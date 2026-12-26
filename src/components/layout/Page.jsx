export const Page = ({ className = 'max-w-7xl', children }) => (
  <div className={`mx-auto px-4 py-10 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);
