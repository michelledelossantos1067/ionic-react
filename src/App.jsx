import React, { useState } from 'react';
import {
  IonApp,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  setupIonicReact
} from '@ionic/react';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import './App.css';
import HomePage from './pages/HomePage';
import Sumadora from './pages/Sumadora';
import TraductorNumeros from './pages/TraductorNumeros';
import TablaMultiplicar from './pages/TablaMultiplicar';
import ExperienciaPersonal from './pages/ExperienciaPersonal';
import Menu from './components/Menu';
setupIonicReact();

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const pages = {
    home: {
      title: 'Home',
      component: HomePage
    },
    sumadora: {
      title: 'Calculadora',
      component: Sumadora
    },
    traductor: {
      title: 'Traductor',
      component: TraductorNumeros
    },
    tabla: {
      title: 'Tabla',
      component: TablaMultiplicar
    },
    experiencia: {
      title: 'Experiencia Personal',
      component: ExperienciaPersonal
    }
  };

  const CurrentPageComponent = pages[currentPage]?.component || HomePage;
  const pageTitle = pages[currentPage]?.title || 'Home';

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <IonApp>
      <Menu onPageChange={handlePageChange} />

      <div className="ion-page" id="main-content">
        <IonHeader>
          <IonToolbar color="light">
            <IonButtons slot="start">
              <IonMenuButton />
            </IonButtons>
            <IonTitle>{pageTitle}</IonTitle>
          </IonToolbar>
        </IonHeader>

        <CurrentPageComponent />
      </div>
    </IonApp>
  );
}

export default App;
