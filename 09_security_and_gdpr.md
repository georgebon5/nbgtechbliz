# PROMPT 09 — Security & GDPR Compliance
**Task για LLM:** Implement ή audit τα security και privacy measures.
**⚠️ ΚΡΙΣΙΜΟ:** Η εφαρμογή αφορά ανήλικους — υψηλότερα standards από ό,τι συνήθως.

## Alignment με το Challenge Brief
- Η ασφάλεια δεν είναι supporting section, είναι βασικό ζητούμενο του challenge.
- Κάθε τεχνική απόφαση πρέπει να περνά από τον κανόνα "minor-safe by default".
- Το parental control σε κάρτα/συναλλαγές είναι υποχρεωτικό operational control.
- Τα extra features επιτρέπονται μόνο όταν τηρούνται πλήρως οι child-safety περιορισμοί.

---

## GDPR Compliance (Ανήλικοι — Article 8)

### Parental Consent Flow (ΑΠΑΡΑΙΤΗΤΟ)
```
Βήμα 1: Parent εισάγει email/phone παιδιού
Βήμα 2: Εμφάνιση full privacy policy (child-friendly language)
Βήμα 3: Checkbox: "Δίνω τη συγκατάθεσή μου ως γονέας/κηδεμόνας"
Βήμα 4: Re-authentication (password ή biometric) για επιβεβαίωση
Βήμα 5: Αποθήκευση: consent_given=true, consent_date, parent_id, ip_address
Βήμα 6: Email confirmation στον γονέα με summary

Χωρίς επιτυχή Βήμα 4: ΚΑΜΙΑ δημιουργία παιδικού λογαριασμού
```

### Data Collection Rules ανά Ηλικία:
| Data | Explorer (8-12) | Navigator (13-17) |
|---|---|---|
| Transactions | ✅ Αποθηκεύεται | ✅ Αποθηκεύεται |
| Location | ❌ Ποτέ | ❌ Ποτέ |
| Device analytics | ❌ | ✅ Anonymized μόνο |
| Behavioral tracking | ❌ | ❌ |
| Chat messages | Temp (48h) | Temp (48h) |
| Mission completion | ✅ | ✅ |
| Real name | ✅ (μόνο backend) | ✅ (μόνο backend) |
| Name shown in app | Display name μόνο | Display name μόνο |

### Right to Erasure (Άρθρο 17)
```
POST /privacy/delete-account
  Role: parent
  Action:
    1. Soft delete child account (is_deleted = true)
    2. Anonymize all transactions (child_id → 'DELETED_USER')
    3. Delete: messages, badges, mission progress
    4. Keep: aggregated/anonymized analytics (no PII)
    5. Send confirmation email
    6. Hard delete after 30 days
```

### Data Retention:
```
Transactions:     7 χρόνια (νομική υποχρέωση — φορολογικό)
Mission data:     2 χρόνια μετά αδράνεια
Chat messages:    48 ώρες (auto-delete)
Session data:     24 ώρες
Push tokens:      Μέχρι logout
Logs (non-PII):   90 ημέρες
```

---

## Authentication Security

### JWT Configuration:
```typescript
const accessTokenConfig = {
  expiresIn: '15m',      // Σύντομη διάρκεια
  algorithm: 'RS256',    // Asymmetric — ασφαλέστερο
  issuer: 'nextjr.nbg.gr'
}

const refreshTokenConfig = {
  expiresIn: '30d',
  // Αποθηκεύεται στη DB — μπορεί να ανακληθεί
  rotation: true         // Νέο refresh token σε κάθε χρήση
}
```

### Sensitive Action Re-auth:
Τα παρακάτω απαιτούν biometric ή password confirmation (ακόμα κι αν ο χρήστης είναι logged in):
```
- Αποστολή χρημάτων >€20
- Αλλαγή spending limits
- Freeze/unblock κάρτα
- Διαγραφή λογαριασμού
- Προβολή full card number
```

### Rate Limiting (Redis):
```
/auth/login:          5 attempts / 15 min / IP
/auth/refresh:        10 requests / hour / user
/requests/money:      3 requests / day / child
/give/donate:         5 donations / day / child
/account/transactions: 100 requests / minute / user
```

---

## Mobile App Security

### Certificate Pinning:
```typescript
// Στο Flutter app:
const allowedCertificates = [
  'sha256/ΑΒΓΔ...=',  // Primary NBG certificate
  'sha256/ΕΖΗΘ...='   // Backup certificate
];
// Αν fail: terminate connection, alert security team
```

### Jailbreak / Root Detection:
```
if (isDeviceRooted || isDeviceJailbroken) {
  showAlert("Η συσκευή σου δεν είναι ασφαλής για τραπεζικές συναλλαγές")
  disableFinancialFeatures()
  // ΔΕΝ κάνουμε logout αυτόματα — ο χρήστης επιλέγει
}
```

### Secure Storage:
```
JWT tokens:       Flutter Secure Storage (Keychain iOS / Keystore Android)
Biometric data:   Device Secure Enclave ONLY — ποτέ στον server
PIN:              Bcrypt hash, ποτέ plaintext
Card numbers:     ΔΕΝ αποθηκεύονται στο device
```

### Screenshot Prevention (sensitive screens):
```dart
// Flutter — σε screens με card data ή balance:
SystemChrome.setEnabledSystemUIMode(SystemUiMode.manual);
// FLAG_SECURE για Android
```

---

## API Security

### Input Validation:
```typescript
// Κάθε endpoint χρησιμοποιεί Zod ή Joi schema validation
const sendMoneySchema = z.object({
  child_id: z.string().uuid(),
  amount: z.number().positive().max(500).multipleOf(0.01),
  message: z.string().max(200).optional()
});
// Αποτυχία validation → 422, ποτέ 500
```

### SQL Injection Prevention:
```typescript
// ΠΑΝΤΑ parameterized queries — ΠΟΤΕ string concatenation
const result = await db.query(
  'SELECT * FROM transactions WHERE account_id = $1 AND created_at > $2',
  [account_id, from_date]
);
// ORM (Prisma/TypeORM) adds another layer
```

### XSS Prevention:
```
- HTML escaping σε όλο το output
- Content-Security-Policy header
- No innerHTML — React/Flutter render only
- DOMPurify για οποιοδήποτε user-generated HTML
```

### Security Headers:
```
Content-Security-Policy: default-src 'self'; script-src 'self'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Strict-Transport-Security: max-age=31536000; includeSubDomains
Referrer-Policy: no-referrer
Permissions-Policy: geolocation=(), camera=(), microphone=()
```

---

## Child-Specific Safety Rules

### Merchant Auto-Block (Non-Configurable):
```sql
-- MCC codes που ΠΑΝΤΑ block για ανήλικους:
INSERT INTO blocked_mccs (mcc, reason) VALUES
  ('5813', 'Bars/Taverns'),
  ('5912', 'Drug Stores with Alcohol'),
  ('7993', 'Video Game Arcades/Gambling'),
  ('7994', 'Video Gaming Establishments'),
  ('7995', 'Betting'),
  ('5999', 'Tobacco Stores'),
  ('7841', 'Adult Video Rental');
```

### Chat Moderation:
```python
def moderate_message(text: str, child_id: str) -> dict:
    # 1. Profanity check (Greek + English wordlist)
    if contains_profanity(text):
        return {"allowed": False, "reason": "profanity"}

    # 2. Personal info detection (phone numbers, emails, addresses)
    if contains_pii(text):  # regex για phone/email patterns
        return {"allowed": False, "reason": "personal_info"}

    # 3. Length check
    if len(text) > 100:
        return {"allowed": False, "reason": "too_long"}

    # 4. URL detection (no links allowed)
    if contains_url(text):
        return {"allowed": False, "reason": "no_links"}

    return {"allowed": True}
```

### Report Abuse System:
```
User reports message →
  1. Immediate: flag message, hide from reporter
  2. If 3+ reports: auto-hide for all
  3. Alert: security team review within 24h
  4. If confirmed: ban sender from chat (24h → 7d → permanent)
  5. Γονέας notification αν το παιδί τους αναφέρθηκε
```

---

## Security Audit Checklist

```
OWASP Mobile Top 10:
  [ ] M1: Improper Platform Usage
  [ ] M2: Insecure Data Storage
  [ ] M3: Insecure Communication
  [ ] M4: Insecure Authentication
  [ ] M5: Insufficient Cryptography
  [ ] M6: Insecure Authorization
  [ ] M7: Client Code Quality
  [ ] M8: Code Tampering
  [ ] M9: Reverse Engineering
  [ ] M10: Extraneous Functionality

GDPR Compliance:
  [ ] Parental consent flow implemented & tested
  [ ] Right to erasure working (test with real account)
  [ ] Data minimization audit (remove unused fields)
  [ ] Privacy policy in Greek (plain language)
  [ ] DPO (Data Protection Officer) notified
  [ ] DPIA (Data Protection Impact Assessment) completed

Penetration Testing:
  [ ] Authentication bypass attempts
  [ ] Privilege escalation (child accessing parent endpoints)
  [ ] SQL injection on all endpoints
  [ ] Mass assignment vulnerabilities
  [ ] Rate limiting bypass
  [ ] JWT tampering
  [ ] Man-in-the-middle (certificate pinning test)
```

---
**→ Επόμενο:** `10_sprint_plan.md`
