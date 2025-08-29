
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';

const LinkTree = () => {
  const socialLinks = [
    { href: 'https://www.linkedin.com/company/zyronix/', icon: faFacebook, label: 'Facebook' },
    { href: 'https://www.linkedin.com/company/zyronix/', icon: faTwitter, label: 'Twitter' },
    { href: 'https://www.linkedin.com/company/zyronix', icon: faInstagram, label: 'Instagram' },
    { href: 'https://www.linkedin.com/company/zyronix', icon: faLinkedin, label: 'LinkedIn' },
    { href: 'https://www.linkedin.com/company/zyronix', icon: faGithub, label: 'GitHub' },
  ];

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
      <div style={{ position: 'relative', width: '250px', height: '250px' }}>
        <ul style={{ 
          listStyleType: 'none',
          margin: 0,
          padding: 0,
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'grid',
          gridTemplateColumns: `repeat(${socialLinks.length}, 1fr)`,
          gap: '10px'
        }}>
          {socialLinks.map((link) => (
            <li
              key={link.label}
              style={{
                width: '48px',
                height: '48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#fff',
                color: '#333',
                borderRadius: '50%',
                boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                transition: 'background-color 0.3s, color 0.3s',
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'inherit',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%'
                }}
              >
                <FontAwesomeIcon icon={link.icon} style={{ fontSize: '24px' }} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LinkTree;
