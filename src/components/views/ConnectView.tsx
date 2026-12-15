import { useState } from 'react';
import Card from '../Card';

export default function ConnectView() {
  const [copied, setCopied] = useState<string | null>(null);

  const contactInfo = [
    {
      id: 'email',
      label: 'Email',
      value: 'hello@example.com',
      icon: '📧',
      link: 'mailto:hello@example.com'
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/your-username',
      icon: '🔗',
      link: 'https://github.com/your-username'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/your-profile',
      icon: '💼',
      link: 'https://www.linkedin.com/in/your-profile'
    }
  ];

  const handleCopy = (value: string, id: string) => {
    navigator.clipboard.writeText(value);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-deep-navy mb-2">
          Let's Connect
        </h2>
        <div className="h-1 w-20 bg-gold mx-auto"></div>
      </div>

      <Card className="p-8 sm:p-12">
        <p className="text-center text-gray-600 text-lg mb-8">
          Feel free to reach out for collaborations, opportunities, or just to say hello.
        </p>

        <div className="space-y-4">
          {contactInfo.map((info) => (
            <div
              key={info.id}
              className="flex items-center justify-between p-4 bg-off-white rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{info.icon}</span>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide">
                    {info.label}
                  </p>
                  <a
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ocean-blue hover:underline"
                  >
                    {info.value}
                  </a>
                </div>
              </div>
              
              <button
                onClick={() => handleCopy(info.value, info.id)}
                className="px-4 py-2 text-sm border border-ocean-blue text-ocean-blue rounded hover:bg-ocean-blue hover:text-white transition-all"
              >
                {copied === info.id ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
