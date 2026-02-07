import React from 'react';
import {
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,

    IonNote
} from '@ionic/react';

import './ExperienciaPersonal.css';

const ExperienciaPersonal = () => {

    const videoId = "czcyijTAsDU";

    return (
        <IonContent className="ion-padding">
            <IonCard className="video-card">
                <IonCardHeader>
                    <IonCardTitle className="ion-text-center">
                        Experiencia Personal
                    </IonCardTitle>
                    <IonNote color="medium" className="ion-text-center">
                        Mi experiencia desarrollando esta aplicación
                    </IonNote>
                </IonCardHeader>

                <IonCardContent>
                    <div className="video-container">
                        <iframe
                            src={`https://www.youtube.com/embed/${videoId}`}
                            title="Experiencia Personal"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="video-iframe"
                        />
                    </div>
                </IonCardContent>
            </IonCard>

        </IonContent>
    );
};

export default ExperienciaPersonal;
