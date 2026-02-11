# ORBIT Scout - Security Policy

## Reporting Security Vulnerabilities

If you discover a security vulnerability, please email security@orbit-scout.local instead of using the issue tracker.

Please include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if available)

## Security Practices

### Backend Security
- API keys stored in environment variables
- CORS properly configured
- Input validation on all endpoints
- Error handling without exposing internals
- Dependencies regularly updated

### Frontend Security
- No sensitive data in localStorage
- HTTPS enforced in production
- Content Security Policy headers
- XSS protection measures

### API Security
- Rate limiting (to be implemented)
- Authentication/Authorization (future)
- SQL injection prevention (if database added)
- CSRF protection

## Supported Versions

| Version | Status | Support Until |
|---------|--------|---|
| 1.0.x   | Active | Ongoing |

## Dependencies

This project depends on:
- Express.js - MIT License
- React - MIT License
- Three.js - MIT License
- Anthropic SDK - MIT License

All dependencies are regularly audited with `npm audit`.

## Deployment Security

### Environment Variables
Never commit:
- `.env` files
- API keys
- Database credentials
- Private tokens

### HTTPS
Always use HTTPS in production.

### CORS
Configure CORS to only allow trusted origins.

## Incident Response

If a vulnerability is discovered:
1. Assess severity
2. Create fix in private branch
3. Test thoroughly
4. Release patch version
5. Announce to users
6. Update documentation

## Contact

Email: security@orbit-scout.local
