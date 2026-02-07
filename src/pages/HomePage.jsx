import React from 'react';
import {
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonAvatar,
  IonText
} from '@ionic/react';
import './HomePage.css';

const HomePage = () => {
  const datosPersonales = {
    nombre: ' Dianny Michelle',
    apellido: 'De los santos De los santos',
    matrícula: '2024-0213',
    foto: '/imagen.png'
  };

  return (
    <IonContent className="ion-padding">
      <IonCard className="profile-card">
        <IonCardHeader>
          <IonCardTitle className="ion-text-center">
            Datos Personales
          </IonCardTitle>
        </IonCardHeader>
        
        <IonCardContent>
          <div className="avatar-container">
            <IonAvatar className="profile-avatar">
              <img
                src={datosPersonales.foto}
                alt="Foto personal"
                onError={(e) => {
                  e.target.src = '/image.png';
                }}
              />
            </IonAvatar>
          </div>

          <IonItem lines="full" className="info-item">
            <IonLabel className="info-label">
              <h2>Nombre</h2>
              <IonText color="primary">
                <p className="info-value">{datosPersonales.nombre}</p>
              </IonText>
            </IonLabel>
          </IonItem>

          <IonItem lines="full" className="info-item">
            <IonLabel className="info-label">
              <h2>Apellido</h2>
              <IonText color="primary">
                <p className="info-value">{datosPersonales.apellido}</p>
              </IonText>
            </IonLabel>
          </IonItem>

          <IonItem lines="none" className="info-item">
            <IonLabel className="info-label">
              <h2>Matrícula</h2>
              <IonText color="primary">
                <p className="info-value">{datosPersonales.matrícula}</p>
              </IonText>
            </IonLabel>
          </IonItem>
        </IonCardContent>
      </IonCard>

    </IonContent>
  );
};

export default HomePage;
