'use client'

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = ({ label, error, ...props }: Props) => (
  <div className="mb-4">
    {label && <label className="block font-semibold mb-2">{label}</label>}
    <input className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${error ? 'border-red-500' : ''}`} {...props} />
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
)