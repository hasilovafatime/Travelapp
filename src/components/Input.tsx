import "../assets/sass/input.scss";


export interface InputProps{
    activity: string[];
  activeActivities: string[]; 
  showProducts: (activity: string) => void; 
}
const Input = ({ activity = [], activeActivities = [], showProducts }: InputProps) => {
  return (
    <div className="Input">
      

      {activity.map((act) => (
        <label key={act}>
          <input
            type="checkbox"
            checked={activeActivities.includes(act)}
            onChange={() => showProducts(act)}
          />
          {act}
        </label>
      ))}
    </div>

  )
}

export default Input