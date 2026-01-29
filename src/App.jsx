import React from "react";
import Header from "./features/Header/Header";
import Hero from "./features/Hero/Hero";
import Benefits from "./features/Benefits/Benefits";
import { GlobalStyles } from "./styles/globalStyles";
import Mechanism from "./features/Mechanism/Mechanism";
import Catalyst from "./features/Catalyst/Catalyst";
import Trials from "./features/Trials/Trials";
import Partnership from "./features/Partnership/Partnership";
import Contacts from "./features/Contacts/Contacts";
import Comparison from "./features/Comparison/Comparison";
import Footer from "./features/Footer/Footer";

function App() {
  return (
    <>
      <GlobalStyles />
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Mechanism />
        <Trials />
        <Catalyst />
        <Partnership />
        <Contacts />
        <Comparison />
        <Footer />
        {/* Сюда добавим следующую секцию "Тройной механизм" */}
      </main>
    </>
  );
}

export default App;
