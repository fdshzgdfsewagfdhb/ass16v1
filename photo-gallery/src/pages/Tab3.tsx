import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonList, IonListHeader, IonItem, IonLabel } from '@ionic/react';

import ExploreContainer from '../components/ExploreContainer';
import './Tab3.css';
import { useState, useEffect } from 'react';

const Tab3: React.FC = () => {
  const [data, setData] = useState([]);
  
  const dataUrl = 'https://dev-human-read-name.pantheonsite.io/wp-json/wp/v2/story?acf_format=standard';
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
          <IonTitle>Tab 3</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 3</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonList id="story-list">
          <IonListHeader>Stories</IonListHeader>
          {data.map((item, index) => (
            <IonItem lines="inset" key={index}>
              <IonLabel>
                <h2>{item.acf?.full_name}</h2>
                <p>{item.acf?.about}</p>
                <p>{item.acf?.content}</p>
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

export default Tab3;
