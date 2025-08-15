import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DemoComponent from './DemoComponent/DemoComponent'
import ExLayout from './ExLayout/ExLayout'
import EventHandling from './EventHandling/EventHandling'
import ConditionalRendering from './ConditionalRendering/ConditionalRendering'
import DemoUseState from './DemoUseState/DemoUseState'
import DataBinding from './DataBinding/DataBinding'
import Excar from './Excar/Excar'
import DemoProp from './DemoProp/DemoProp'
import RenderWithMap from './RenderWithMap/RenderWithMap'
import ExCarAdvance from './ExCarAdvance/ExCarAdvance'
import ExShoe from './ExShoe/ExShoe'
import LearnHook from './LearnHook/LearnHook'
import ExRenderApi from './ExRenderApi/ExRenderApi'
import DemoForm from './DemoForm/DemoForm'
import ExFormApi from './ExFormApi/ExFormApi'

function App() {

  return (
    <div>
      {/*---- Day 1 ---- */}
      {/* <DemoComponent />
      <ExLayout /> */}
      {/* <EventHandling /> */}
      {/* <ConditionalRendering /> */}
      {/* <DemoUseState /> */}
      {/*---- Day 2 ----  */}
      {/* <DataBinding /> */}
      {/* <Excar /> */}
      {/* <DemoProp /> */}
      {/* ---- Day 3 ---- */}
      {/* <RenderWithMap /> */}
      {/* <ExCarAdvance /> */}
      <ExShoe />
      {/* <LearnHook /> */}
      {/* <ExRenderApi /> */}
      {/* <DemoForm /> */}
      {/* <ExFormApi /> */}

    </div>
  )
}

export default App
