import {specialityData} from '../assets/assets'
import { Link } from 'react-router-dom'
function SpecialityMenu() {
  return (
    <div className='flex flex-col items-center gap-4 text-gray-800 py-18 ' id='speciality'>
        <h1 className='text-3xl font-medium '>Find by Speciality</h1>
        <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free</p>
        <div className='flex flex-row sm:justify-center gap-4 pt-5 w-full overflow-scroll hide-scrollbar'>
          {specialityData.map((item,index)=>(
            <Link onClick={()=>scrollTo(0,0)} className='flex flex-col items-center text-xs cursor-pointer  flex-shrink-0 hover:translate-y-[-10px] duration-500 transition-all' key={index} to={`/doctors/${item.speciality}`}>
              <img className='w-16 sm:w-24 mb-2' src={item.image} alt="" />
              <p>{item.speciality}</p>
            </Link>
          ))}
        </div>
    </div>
  )
}

export default SpecialityMenu




//overflow-y-scroll for vertical scrolling
//overflow-scroll for horizonal scrolling
//flex-shrink-0 : flex is having property that the content inside flex will shrink as the size of screen changes but with this property contents will not shrink

// | Part             | Meaning                                                                   |
// | ---------------- | ------------------------------------------------------------------------- |
// | `flex-grow: 1 (it is applied on child under parent flex)`   | The item can **grow** to fill available space.                            |
// | `flex-shrink: 1` (it is applied on child under parent flex) | The item can **shrink** if needed.                                        |
// | `flex-basis: 0%` | The item starts with **0% of the space**, then grows equally with others. |


//flex-1 makes the item expand and fill available space equally with other flex-1 siblings inside a flex container.
// The flex-1 property in Tailwind CSS is a shortcut for:
// css
// Copy code
// flex: 1 1 0%;
// ✅ What it means:
// Part	Meaning
// flex-grow: 1	The item can grow to fill available space.
// flex-shrink: 1	The item can shrink if needed.
// flex-basis: 0%	The item starts with 0% of the space, then grows equally with others.






// 1.Using Only flex
// the children will only take up as much space as their content needs — they won't automatically grow to fill remaining space.



// 2.Using flex-1
// When you give a child flex-1, you're saying:

// "This child should grow and take as much space as possible."
// ➡️ Now both boxes will grow equally and fill the full width of the parent.
