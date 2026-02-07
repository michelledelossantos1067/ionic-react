import React, { useState } from 'react';
import {
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonIcon,
    IonText,
    IonNote,
} from '@ionic/react';
import { languageOutline, refreshOutline } from 'ionicons/icons';
import { numeroALetras, validarRango } from '../utils/numeroALetras';
import './TraductorNumeros.css';

const TraductorNumeros = () => {
    const [numero, setNumero] = useState('');
    const [traduccion, setTraduccion] = useState('');
    const [mostrarResultado, setMostrarResultado] = useState(false);
    const [error, setError] = useState('');

    const traducir = () => {
        const num = parseInt(numero);

        if (numero === '' || isNaN(num)) {
            setError('Por favor ingrese un número válido');
            setMostrarResultado(false);
            return;
        }

        if (!validarRango(num)) {
            setError('El número debe estar entre 1 y 1000');
            setMostrarResultado(false);
            return;
        }

        const resultado = numeroALetras(num);
        setTraduccion(resultado);
        setError('');
        setMostrarResultado(true);
    };

    const limpiar = () => {
        setNumero('');
        setTraduccion('');
        setError('');
        setMostrarResultado(false);
    };

    const handleInputChange = (value) => {
        setNumero(value);
        setError('');
        setMostrarResultado(false);
    };

    return (
        <IonContent className="ion-padding">
            <IonCard className="translator-card">
                <IonCardHeader>
                    <IonCardTitle className="ion-text-center">
                        Traductor de Números a Letras
                    </IonCardTitle>
                </IonCardHeader>

                <IonCardContent>
                    <IonNote color="medium" className="ion-text-center">
                        <p>Ingrese un número del 1 al 1000</p>
                    </IonNote>

                    <IonItem className="input-item">
                        <IonLabel position="floating">Número</IonLabel>
                        <IonInput
                            type="number"
                            min="1"
                            max="1000"
                            value={numero}
                            placeholder="Ej: 456"
                            onIonInput={(e) => handleInputChange(e.target.value)}
                            clearInput
                        />
                    </IonItem>

                    {error && (
                        <IonText color="danger">
                            <p className="error-message">{error}</p>
                        </IonText>
                    )}

                    <div className="button-container">
                        <IonButton
                            expand="block"
                            onClick={traducir}
                            color="primary"
                            className="action-button"
                        >
                            <IonIcon icon={languageOutline} slot="start" />
                            Traducir
                        </IonButton>

                        <IonButton
                            expand="block"
                            onClick={limpiar}
                            color="medium"
                            fill="outline"
                            className="action-button"
                        >
                            <IonIcon icon={refreshOutline} slot="start" />
                            Limpiar
                        </IonButton>
                    </div>

                    {mostrarResultado && !error && (
                        <div className="result-container">
                            <IonText color="medium">
                                <p className="result-label">Número en letras:</p>
                            </IonText>
                            <IonText color="primary">
                                <h2 className="result-text">{traduccion}</h2>
                            </IonText>
                            <IonText color="medium">
                                <p className="result-number">({numero})</p>
                            </IonText>
                        </div>
                    )}
                </IonCardContent>
            </IonCard>

        </IonContent>
    );
};

export default TraductorNumeros;
