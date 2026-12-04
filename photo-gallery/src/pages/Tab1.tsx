import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonList, IonListHeader, IonItem, IonLabel } from '@ionic/react';

import ExploreContainer from '../components/ExploreContainer';
import './Tab1.css';
import { useState, useEffect } from 'react';

const Tab1: React.FC = () => {
  const [data, setData] = useState([]);
  
  const dataUrl = 'https://dev-human-read-name.pantheonsite.io/wp-json/wp/v2/idea?acf_format=standard';
  useEffect(() => {
    fetch(dataUrl)
      .then((response) => response.json())
      .then((data) => setData(data))
      .catch((error) => console.error('Error fetching data:', error))
  },[])
  console.log(data);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 1</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 1</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonList id="idea-list">
          <IonListHeader>Ideas</IonListHeader>
          {data.map((item, index) => (
            <IonItem lines="inset" key={index}>
              <IonLabel>
                <h2>{item.acf?.full_name}</h2>
                <p>{item.acf?.what_to_do}</p>
                <p>{item.acf?.what_to_get}</p>
                <img src={item.acf?.image} 
                style={{
                  width: '150px',      
                  height: 'auto',      
                  objectFit: 'contain',
                  objectPosition: 'center',
                  }}/>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
