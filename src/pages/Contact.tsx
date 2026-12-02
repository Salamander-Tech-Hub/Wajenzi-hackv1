import React, { useState } from 'react';
import NavBar from '../components/Navbar';
import ThemeButton from '../components/ThemeButton';
import BookshelfCoverFlip from '../components/originkit/ui/bookshelf-cover-flip';

const SOCIAL_BOOKS = [
  { title: 'LinkedIn', subtitle: '@salamander-tech-hub', href: 'https://www.linkedin.com/company/salamander-tech-hub', spineColor: '#243B64', textColor: '#FFFFFF', coverColor: '#243B64' },
  { title: 'Instagram', subtitle: '@salamander_hub', spineColor: '#B83B72', textColor: '#FFFFFF', coverColor: '#B83B72' },
  { title: 'TikTok', subtitle: '@salamander_hub', href: 'https://www.tiktok.com/@salamandertechhub', spineColor: '#161616', textColor: '#FFFFFF', coverColor: '#161616' },
  { title: 'X', subtitle: '@Salamander_hub', href: 'https://x.com/Salamander_hub?s=20', spineColor: '#E7E1D5', textColor: '#161616', coverColor: '#E7E1D5' },
];

interface ContactForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

interface ContactSectionProps {
  motionEnabled: boolean;
  motionToggleDisabled: boolean;
  onToggleMotion: () => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({
  motionEnabled,
  motionToggleDisabled,
  onToggleMotion,
}) => {
  const [formData, setFormData] = useState<ContactForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  return (
    <section className="relative z-10 min-h-screen bg-transparent py-16 px-4 text-white">
      <NavBar
        motionEnabled={motionEnabled}
        motionToggleDisabled={motionToggleDisabled}
        onToggleMotion={onToggleMotion}
      />
      <div className="container mx-auto max-w-6xl mt-24">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h1 className="mb-6 text-5xl font-black tracking-[0.08em] text-[#FFF44F] drop-shadow-[0_0_28px_rgba(255,244,79,0.55)] md:text-6xl">
            GET IN TOUCH
          </h1>
          <p className="mx-auto max-w-2xl text-xl font-medium leading-relaxed text-white">
            Contact us if you need supports for next event
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label htmlFor="firstName" className="block text-sm font-medium text-white mb-2 group-hover:text-yellow-400 transition-colors">
                    First name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 hover:border-gray-600"
                    placeholder="Enter your first name"
                    style={{ caretColor: '#FFED00' }}
                  />
                </div>
                <div className="group">
                  <label htmlFor="lastName" className="block text-sm font-medium text-white mb-2 group-hover:text-yellow-400 transition-colors">
                    Last name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 hover:border-gray-600"
                    placeholder="Enter your last name"
                    style={{ caretColor: '#FFED00' }}
                  />
                </div>
              </div>

              {/* Contact Info Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label htmlFor="email" className="block text-sm font-medium text-white mb-2 group-hover:text-yellow-400 transition-colors">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 hover:border-gray-600"
                    placeholder="Enter your email"
                    style={{ caretColor: '#FFED00' }}
                  />
                </div>
                <div className="group">
                  <label htmlFor="phone" className="block text-sm font-medium text-white mb-2 group-hover:text-yellow-400 transition-colors">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 hover:border-gray-600"
                    placeholder="Enter your phone number"
                    style={{ caretColor: '#FFED00' }}
                  />
                </div>
              </div>

              {/* Message Field */}
              <div className="group">
                <label htmlFor="message" className="block text-sm font-medium text-white mb-2 group-hover:text-yellow-400 transition-colors">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 hover:border-gray-600 resize-none"
                  placeholder="Enter your message..."
                  style={{ caretColor: '#FFED00' }}
                />
              </div>

              {/* Submit Button */}
              <ThemeButton type="submit" variant="primary" className="w-full py-4">
                SEND MESSAGE
              </ThemeButton>
            </form>
          </div>

          {/* Social Media Section */}
          <div className="overflow-hidden rounded-2xl border border-[#FFED00]/30 bg-[#0b0b0b]/90 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] md:p-8">
            <div className="text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#FFED00]">Find us online</p>
              <h3 className="text-3xl font-bold text-white">Stay connected</h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-300">
                Flip through our social handles and keep up with the latest from Salamander Tech Hub.
              </p>
              <div className="mx-auto mt-6 h-[360px] w-full max-w-[560px]">
                <BookshelfCoverFlip
                  books={SOCIAL_BOOKS}
                  label="Social media"
                  monogram="S"
                  background="transparent"
                  style={{ width: '100%', height: '100%', minWidth: 0, minHeight: 0 }}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
