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
    IonGrid,
    IonRow,
    IonCol
} from '@ionic/react';
import { addCircleOutline, refreshOutline } from 'ionicons/icons';
import './Sumadora.css';

const Sumadora = () => {
    const [numero1, setNumero1] = useState('');
    const [numero2, setNumero2] = useState('');
    const [resultado, setResultado] = useState(null);
    const [mostrarResultado, setMostrarResultado] = useState(false);

    const sumar = () => {
        const num1 = parseFloat(numero1) || 0;
        const num2 = parseFloat(numero2) || 0;
        const suma = num1 + num2;

        setResultado(suma);
        setMostrarResultado(true);
    };
    const limpiar = () => {
        setNumero1('');
        setNumero2('');
        setResultado(null);
        setMostrarResultado(false);
    };

    return (
        <IonContent className="ion-padding">
            <IonCard className="calculator-card">
                <IonCardHeader>
                    <IonCardTitle className="ion-text-center">
                        Calculadora
                    </IonCardTitle>
                </IonCardHeader>

                <IonCardContent>
                    <IonGrid>
                        <IonRow>
                            <IonCol>
                                <IonItem className="input-item">
                                    <IonLabel position="floating">Primer Número</IonLabel>
                                    <IonInput
                                        type="number"
                                        value={numero1}
                                        placeholder="0"
                                        onIonInput={(e) => setNumero1(e.target.value)}
                                        clearInput
                                    />
                                </IonItem>
                            </IonCol>
                        </IonRow>

                        <IonRow>
                            <IonCol>
                                <IonItem className="input-item">
                                    <IonLabel position="floating">Segundo Número</IonLabel>
                                    <IonInput
                                        type="number"
                                        value={numero2}
                                        placeholder="0"
                                        onIonInput={(e) => setNumero2(e.target.value)}
                                        clearInput
                                    />
                                </IonItem>
                            </IonCol>
                        </IonRow>

                        <IonRow className="ion-margin-top">
                            <IonCol size="6">
                                <IonButton
                                    expand="block"
                                    onClick={sumar}
                                    color="primary"
                                >
                                    <IonIcon icon={addCircleOutline} slot="start" />
                                    Sumar
                                </IonButton>
                            </IonCol>
                            <IonCol size="6">
                                <IonButton
                                    expand="block"
                                    onClick={limpiar}
                                    color="medium"
                                    fill="outline"
                                >
                                    <IonIcon icon={refreshOutline} slot="start" />
                                    Limpiar
                                </IonButton>
                            </IonCol>
                        </IonRow>
                    </IonGrid>

                    {mostrarResultado && (
                        <div className="result-container">
                            <IonText color="medium">
                                <p className="result-label">Resultado:</p>
                            </IonText>
                            <IonText color="primary">
                                <h1 className="result-value">{resultado}</h1>
                            </IonText>
                            <IonText color="medium">
                                <p className="operation-detail">
                                    {numero1 || 0} + {numero2 || 0} = {resultado}
                                </p>
                            </IonText>
                        </div>
                    )}
                </IonCardContent>
            </IonCard>

        </IonContent>
    );
};

export default Sumadora;
