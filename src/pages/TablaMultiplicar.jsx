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
    IonList,
    IonBadge
} from '@ionic/react';
import { calculatorOutline, refreshOutline } from 'ionicons/icons';
import './TablaMultiplicar.css';


const TablaMultiplicar = () => {
    const [numero, setNumero] = useState('');
    const [tabla, setTabla] = useState([]);
    const [mostrarTabla, setMostrarTabla] = useState(false);


    const generarTabla = () => {
        const num = parseInt(numero);

        if (numero === '' || isNaN(num)) {
            return;
        }

        const nuevaTabla = [];
        for (let i = 1; i <= 13; i++) {
            nuevaTabla.push({
                multiplicador: i,
                operacion: `${num} × ${i}`,
                resultado: num * i
            });
        }

        setTabla(nuevaTabla);
        setMostrarTabla(true);
    };

    const limpiar = () => {
        setNumero('');
        setTabla([]);
        setMostrarTabla(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            generarTabla();
        }
    };

    return (
        <IonContent className="ion-padding">
            <IonCard className="tabla-card">
                <IonCardHeader>
                    <IonCardTitle className="ion-text-center">
                        Tabla de Multiplicar
                    </IonCardTitle>
                </IonCardHeader>

                <IonCardContent>

                    <IonItem className="input-item">
                        <IonLabel position="floating">Ingrese un número</IonLabel>
                        <IonInput
                            type="number"
                            value={numero}
                            placeholder="Ej: 7"
                            onIonInput={(e) => setNumero(e.target.value)}
                            onKeyPress={handleKeyPress}
                            clearInput
                        />
                    </IonItem>

                    <div className="button-container">
                        <IonButton
                            expand="block"
                            onClick={generarTabla}
                            color="primary"
                            disabled={!numero}
                        >
                            <IonIcon icon={calculatorOutline} slot="start" />
                            Generar Tabla
                        </IonButton>

                        <IonButton
                            expand="block"
                            onClick={limpiar}
                            color="medium"
                            fill="outline"
                        >
                            <IonIcon icon={refreshOutline} slot="start" />
                            Limpiar
                        </IonButton>
                    </div>
                </IonCardContent>
            </IonCard>

            {mostrarTabla && tabla.length > 0 && (
                <IonCard className="results-card">
                    <IonCardHeader>
                        <IonCardTitle className="ion-text-center tabla-title">
                            Tabla del {numero}
                        </IonCardTitle>
                    </IonCardHeader>

                    <IonCardContent>
                        <IonList className="tabla-list">
                            {tabla.map((item, index) => (
                                <IonItem
                                    key={index}
                                    className="tabla-item"
                                    lines={index === tabla.length - 1 ? "none" : "full"}
                                >
                                    <IonBadge
                                        color={index < 10 ? "primary" : "success"}
                                        slot="start"
                                        className="item-badge"
                                    >
                                        {item.multiplicador}
                                    </IonBadge>

                                    <IonLabel>
                                        <div className="operation-container">
                                            <span className="operation">{item.operacion}</span>
                                            <span className="equals">=</span>
                                            <span className="result">{item.resultado}</span>
                                        </div>
                                    </IonLabel>
                                </IonItem>
                            ))}
                        </IonList>
                    </IonCardContent>
                </IonCard>
            )}

        </IonContent>
    );
};

export default TablaMultiplicar;
