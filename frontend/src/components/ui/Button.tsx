'use client'

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  loading?: boolean
}

export const Button = ({ variant = 'primary', loading, className, children, ...props }: Props) => {
  const styles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-300 text-black hover:bg-gray-400',
    outline: 'border-2 border-blue-600 text-blue-600',
  }
  return (
    <button className={`px-4 py-2 rounded-lg font-semibold transition ${styles[variant]} ${className}`} disabled={loading} {...props}>
      {loading && <span className="mr-2">⏳</span>}
      {children}
    </button>
  )
}