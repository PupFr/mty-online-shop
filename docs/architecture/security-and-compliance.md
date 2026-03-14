# Security and Compliance Baseline

## Authentication and access
- Admin app requires secure staff authentication.
- Role-based access for operational actions.
- Session and CSRF protections for authenticated surfaces.

## Data and privacy
- No secrets in source control.
- Environment-driven configuration only.
- PII minimized and accessed on least-privilege basis.

## Commerce-specific controls
- age gate banner and terms acceptance at checkout
- suspicious-order flags + manual review queue
- discreet packaging as explicit order attribute
- private communication preferences per customer

## API protections
- DTO validation + strict schemas
- endpoint rate limiting
- centralized error handling
- structured logging for auditability
