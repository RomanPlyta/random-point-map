import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import { Sidebar, MapTools } from "../index";
import "leaflet/dist/leaflet.css";

const blueIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function ChangeView({ center }) {
  const map = useMap();
  if (center) {
    map.flyTo(center, map.getZoom(), {
      animate: true,
      duration: 1.5,
      easeLinearity: 0.25,
    });
  }
  return null;
}

export default function Map() {
  const [map, setMap] = useState(null);
  const [position, setPosition] = useState(null);
  const [history, setHistory] = useState([]);
  const [landOnly, setLandOnly] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateRandomPoint = async () => {
    if (isGenerating) return;
    setIsGenerating(true);

    let validPoint = false;
    let lat, lng, placeName, newPoint, id;

    while (!validPoint) {
      lat = +(Math.random() * 180 - 90).toFixed(4);
      lng = +(Math.random() * 360 - 180).toFixed(4);

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&zoom=3&accept-language=en`,
        );
        const data = await res.json();

        const isOcean = data.error || !data.address;
        placeName = data.address?.country || data.name || "Ocean";

        if (landOnly && isOcean) {
          await new Promise((r) => setTimeout(r, 1000));
          continue;
        }

        validPoint = true;
      } catch {
        if (landOnly) {
          await new Promise((r) => setTimeout(r, 1000));
          continue;
        }
        placeName = "Невідомо";
        validPoint = true;
      }
    }

    newPoint = [lat, lng];
    id = Date.now();

    setPosition(newPoint);
    setHistory((prev) => [{ id, coords: newPoint, name: placeName }, ...prev]);
    setIsGenerating(false);
  };

  const handleClear = () => {
    setHistory([]);
    setPosition(null);
  };

  const handleDeleteItem = (id) => {
    setHistory((prev) => {
      const itemToDelete = prev.find((item) => item.id === id);
      if (
        itemToDelete &&
        position &&
        itemToDelete.coords[0] === position[0] &&
        itemToDelete.coords[1] === position[1]
      ) {
        setPosition(null);
      }
      return prev.filter((item) => item.id !== id);
    });
  };

  return (
    <div className="app-container">
      <Sidebar
        history={history}
        onGenerate={generateRandomPoint}
        onClear={handleClear}
        onItemClick={setPosition}
        onDeleteItem={handleDeleteItem}
        isGenerating={isGenerating}
      />

      <div className="map-wrapper">
        <MapTools
          map={map}
          landOnly={landOnly}
          setLandOnly={setLandOnly}
          showAll={showAll}
          setShowAll={setShowAll}
        />

        <MapContainer
          ref={setMap}
          center={[0, 0]}
          zoom={2}
          minZoom={2}
          zoomControl={false}
          style={{ height: "100%", width: "100%" }}
          worldCopyJump={true}
        >
          <ChangeView center={position} />
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {showAll
            ? history.map((item) => {
                const isActive =
                  position &&
                  item.coords[0] === position[0] &&
                  item.coords[1] === position[1];
                return (
                  <Marker
                    key={item.id}
                    position={item.coords}
                    icon={isActive ? redIcon : blueIcon}
                  />
                );
              })
            : position && <Marker position={position} icon={redIcon} />}
        </MapContainer>
      </div>
    </div>
  );
}
