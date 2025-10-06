import React from 'react'
import "./Header.css"

export default function Header({
    title
}) {
    return (
        <>
        <h1 className="header" data-testID="mainHeader">{title}</h1>
        <h1 className="header">Duplicate</h1>
        </>
    )
}
