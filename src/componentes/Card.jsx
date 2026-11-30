const Card = ({children, bg="bg-gray-100"}) => {
  return (
    <div className={`${bg} rounder-lg p-6 shadow-md`}>
        {children}
    </div>
  )
}
export default Card