import { useState } from 'react';

function ButtonAdd() {
    const [count, setCount] = useState(0);
     return (
        <>
            <button onClick={() => { setCount((count) => count + 1)
          //setFontSize((size) => size + 2)
        }}>
          count is {count}
        </button>
         <button
          onClick={() => {
            setCount((count) => count - 1)
            //setFontSize((size) => size - 2) // ลดขนาดตัวอักษร
          }}
        >
          ลบ
        </button>
        </>
    );
}

export default ButtonAdd;