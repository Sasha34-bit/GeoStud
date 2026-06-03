import "react-leaflet";
import type { LatLngExpression } from "leaflet";

declare module "react-leaflet" {
  interface MapContainerProps {
    center?: LatLngExpression;
    zoom?: number;
    scrollWheelZoom?: boolean;
  }

  interface TileLayerProps {
    attribution?: string;
  }
}
