//import { useState } from 'react';

import ButtonAdd from "./ButtonAdd";

export default function HeaderTxt({ title, txtsize, status }: {title: string, txtsize: string, status: boolean }) {
    //const [count, setCount] = useState(50)
    //const title: string = 'CSMJU'
    //const status: boolean = false; // true = เขียว, false = แดง

    return (
        <>
            <h1 className={status ? "green-txt" : "red-txt"}style={{ fontSize: `${txtsize}px` }}>{title}</h1>
            <ButtonAdd />
        </>
    );
}

