import './MyLabel.css';

interface Props {
    /** 
    *Text to display
    */
    label: string;

    /** 
    *Label size
    */
    size?: 'normal' | 'h1' | 'h2' | 'h3';

    /** 
    *Caps
    */
    allCaps?: boolean;

    /** 
    *Background Color
    */
    color?: 'text-primary' | 'text-secondary' | 'text-tertiary';

    /** 
    *Text Color
    */
    fontColor?: string;
}


export const MyLabel = ({label, size = 'normal', allCaps= false, color, fontColor='#ddd'}: Props) => {
  return (
    <span className={`${size} ${color}`} style={{color: fontColor}}>{allCaps? label.toUpperCase() : label}</span>
  )
}

export default MyLabel
