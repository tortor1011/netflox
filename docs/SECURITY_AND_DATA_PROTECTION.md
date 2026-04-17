# Netflox Security and Data Protection

## 1) Objective

TH: ป้องกันข้อมูลรั่วไหลและลดความเสี่ยงด้านความปลอดภัยตั้งแต่ระดับสถาปัตยกรรม

EN: Prevent data leakage and reduce security risk by design.

## 2) Data Classification

- Public: catalog metadata, public posters
- Internal: ranking snapshots, aggregated analytics
- Sensitive: user watch history, likes, preferences
- Secret: tokens, API keys, service credentials

## 3) Data Leakage Threats

- Sensitive fields exposed in API response
- Tokens leaked through logs or client storage
- Misconfigured CORS and permissive headers
- Over-privileged service accounts
- Query endpoints returning cross-user data

## 4) Security Controls

Transport and headers:
- HTTPS only
- Strict transport security
- Content security policy
- X-Content-Type-Options and frame protections

Application controls:
- Validate and sanitize all input
- Enforce authorization checks on every user-state API
- Use server-side session or secure httpOnly cookies when auth is introduced
- Never return secret fields in API payload

Secrets and config:
- Keep secrets in environment variables
- No secrets committed to repository
- Rotate secrets periodically

Logging and telemetry:
- Redact personal identifiers and tokens
- Use request ids for tracing
- Keep audit logs for sensitive operations

## 5) Retention and Privacy Policy Baseline

- Keep only necessary user-state data
- Define retention windows for watch events and logs
- Provide deletion workflow in future auth phase
- Keep anonymized aggregate analytics when possible

## 6) Incident Response

1. Detect through alerts and anomaly signals
2. Contain by disabling affected route or key
3. Investigate with trace id and audit logs
4. Remediate with patch, key rotation, and data cleanup
5. Review and update controls

## 7) Security Verification Checklist

- No high severity vulnerabilities in dependency scan
- No secret value in git history
- API contract review confirms no sensitive overexposure
- CORS policy restricted to intended origins
- Redaction verified in logs
