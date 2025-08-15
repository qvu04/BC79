import React from 'react'
import Header from './Header'
import Nagivation from './Nagivation'
import Content from './Content'
import Footer from './Footer'

export default function ExLayout() {
    return (
        <div>
            <Header />
            <div className='flex'>
                <Nagivation />
                <Content />
            </div>
            <Footer />
        </div>
    )
}
