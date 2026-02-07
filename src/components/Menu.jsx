import React from 'react';
import {
    IonMenu,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonIcon,
    IonLabel
} from '@ionic/react';
import {
    personOutline,
    calculatorOutline,
    textOutline,
    gridOutline,
    videocamOutline
} from 'ionicons/icons';


const Menu = ({ onPageChange }) => {
    const menuItems = [
        {
            title: 'Home',
            icon: personOutline,
            page: 'home',
            description: 'Datos personales'
        },
        {
            title: 'Calculadora',
            icon: calculatorOutline,
            page: 'sumadora',
            description: 'Suma dos números'
        },
        {
            title: 'Traductor',
            icon: textOutline,
            page: 'traductor',
            description: 'Números a letras'
        },
        {
            title: 'Tabla',
            icon: gridOutline,
            page: 'tabla',
            description: 'Tablas del 1 al 13'
        },
        {
            title: 'Experiencia Personal',
            icon: videocamOutline,
            page: 'experiencia',
            description: 'Video explicativo'
        }
    ];

    const handleMenuClick = (page) => {
        onPageChange(page);
        const menu = document.querySelector('ion-menu');
        if (menu) {
            menu.close();
        }
    };

    return (
        <IonMenu contentId="main-content" type="overlay">
            <IonHeader>
                <IonToolbar color="secondary">
                    <IonTitle>Menú Principal</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent>
                <IonList>
                    {menuItems.map((item, index) => (
                        <IonItem
                            key={index}
                            button
                            onClick={() => handleMenuClick(item.page)}
                            detail={true}
                        >
                            <IonIcon icon={item.icon} slot="start" />
                            <IonLabel>
                                <h2>{item.title}</h2>
                                <p>{item.description}</p>
                            </IonLabel>
                        </IonItem>
                    ))}
                </IonList>
            </IonContent>
        </IonMenu>
    );
};

export default Menu;
