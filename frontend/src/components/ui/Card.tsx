export const Card = ({ children, className = '' }: any) => (
  <div className={`bg-white rounded-lg shadow p-6 ${className}`}>{children}</div>
)