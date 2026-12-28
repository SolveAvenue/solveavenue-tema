// Datos de la casa de viajes. Solo se carga en sus páginas.
// Lugar: [país ISO, en, es, 12 × (máxima media °C, mínima media °C, días de lluvia al mes)]. Medias de 2010 a 2024 con observaciones diarias de la NOAA (GHCN-Daily y GSOD).
// Los días de lluvia son orientativos: en algunas estaciones se estiman a partir de las observaciones de lluvia. En pantalla solo se enseñan en tres niveles.
SV.places=[
["US","New York","Nueva York",[5,-2,9,6,-1,9,11,3,8,17,8,9,22,13,9,27,18,9,30,22,9,29,21,9,25,17,7,19,12,7,12,5,7,8,2,10]],
["US","Los Angeles","Los Ángeles",[21,10,4,20,10,4,21,11,4,23,13,2,23,15,1,25,17,0,28,18,0,29,19,0,29,18,0,27,16,1,23,12,2,20,9,5]],
["US","Miami","Miami",[25,16,5,26,18,5,27,19,4,29,22,7,31,24,9,32,25,15,33,26,14,33,26,16,32,25,16,30,24,11,28,21,8,26,19,6]],
["US","Orlando","Orlando",[22,10,5,25,13,5,27,14,4,29,17,5,32,20,7,33,23,13,34,24,14,33,24,14,32,23,12,30,20,6,26,16,5,24,13,5]],
["US","Las Vegas","Las Vegas",[15,5,2,18,7,2,22,10,2,27,14,1,31,19,1,39,25,0,41,29,2,40,27,1,35,23,1,28,16,1,20,9,1,15,5,2]],
["US","San Francisco","San Francisco",[15,9,8,16,9,8,16,9,10,17,10,5,18,11,2,19,12,1,19,13,0,20,13,0,21,14,1,21,13,2,17,11,6,15,9,9]],
["US","San Diego","San Diego",[19,10,5,19,10,5,20,12,5,21,14,2,21,16,2,22,17,0,24,19,0,25,20,0,26,19,1,24,17,2,22,12,3,19,10,4]],
["US","Chicago","Chicago",[0,-7,8,2,-7,8,9,0,8,15,4,10,22,11,11,27,16,9,29,19,8,29,19,7,25,15,7,18,8,8,9,1,7,4,-4,7]],
["US","New Orleans","Nueva Orleans",[17,7,8,20,10,8,23,14,6,26,17,7,30,21,7,33,24,10,33,25,12,34,25,12,32,23,7,28,18,4,22,13,6,19,10,7]],
["US","Honolulu","Honolulu (Hawái)",[27,20,4,27,20,6,27,20,5,28,21,4,29,22,4,30,23,2,31,24,2,31,24,2,31,24,3,31,23,3,29,22,3,28,21,5]],
["US","Denver","Denver",[7,-8,3,7,-8,5,13,-2,4,16,1,6,21,6,8,29,13,6,32,16,6,31,15,5,28,10,4,19,3,3,13,-3,3,8,-7,3]],
["US","Seattle","Seattle",[9,3,16,9,3,16,12,4,14,15,6,13,19,9,7,22,12,7,26,14,2,26,15,3,22,13,7,16,9,12,11,5,16,8,3,16]],
["US","Boston","Boston",[3,-4,9,5,-4,9,8,0,8,14,5,10,20,11,9,25,16,9,29,20,7,28,19,7,24,15,7,18,10,8,11,3,8,6,-1,9]],
["US","Washington, D.C.","Washington D. C.",[7,-1,7,10,1,9,14,4,7,20,9,8,25,15,9,30,20,8,33,23,9,31,22,8,28,18,7,21,12,6,15,5,6,10,2,8]],
["US","Nashville","Nashville",[9,-1,8,12,1,10,17,5,10,23,10,10,27,15,9,32,20,8,33,22,9,32,21,9,29,17,7,24,11,7,17,4,7,12,2,9]],
["US","Phoenix","Phoenix",[20,8,2,22,9,3,26,13,2,31,17,1,35,21,0,41,27,0,42,30,3,41,29,4,39,26,2,33,19,2,25,12,2,20,8,3]],
["US","Austin","Austin",[17,5,5,19,7,6,24,12,5,27,15,5,31,20,7,35,23,5,37,24,3,38,25,3,34,22,5,29,16,5,22,11,5,19,7,5]],
["US","Anchorage","Anchorage (Alaska)",[-4,-11,5,-2,-9,8,1,-7,4,7,-1,4,14,5,4,18,10,5,19,12,9,18,11,12,14,7,12,7,0,8,-1,-7,7,-3,-9,8]],
["PR","San Juan","San Juan",[29,23,13,29,23,13,29,23,11,30,24,12,31,25,13,32,26,12,32,26,15,32,26,15,32,26,15,32,26,13,30,24,16,29,24,16]],
["CA","Toronto","Toronto",[0,-6,9,1,-6,10,6,-2,8,12,4,10,20,11,8,24,15,9,28,19,7,26,18,6,23,14,7,15,8,10,9,2,8,3,-2,10]],
["CA","Vancouver","Vancouver",[7,2,17,7,1,15,10,3,15,13,6,12,17,9,8,20,12,7,23,14,3,23,14,4,19,12,8,14,7,13,9,3,16,7,1,17]],
["CA","Montreal","Montreal",[-4,-11,12,-2,-10,13,4,-4,11,11,3,12,20,10,9,24,15,11,27,18,9,26,17,9,22,13,8,14,7,10,6,0,10,0,-6,13]],
["MX","Cancún","Cancún",[27,20,10,28,21,6,28,22,3,30,23,3,31,24,6,31,25,11,32,25,6,32,25,10,31,24,13,30,23,13,28,21,12,28,20,10]],
["MX","Mexico City","Ciudad de México",[23,8,1,26,10,1,27,11,2,29,13,4,29,14,7,27,14,10,25,13,16,26,13,13,25,13,11,25,12,5,24,10,2,24,9,1]],
["MX","Los Cabos","Los Cabos",[26,14,1,27,14,0,28,16,0,30,17,0,32,20,0,33,24,1,34,26,2,34,26,4,33,24,5,32,21,2,30,18,1,27,15,1]],
["MX","Puerto Vallarta","Puerto Vallarta",[27,17,1,26,17,2,27,17,0,28,19,0,29,22,1,31,25,10,32,25,14,32,25,17,32,25,16,31,24,7,30,21,2,27,18,2]],
["MX","Guadalajara","Guadalajara",[25,6,1,26,8,3,29,10,1,31,12,0,32,15,3,30,17,13,27,17,19,27,17,16,27,16,13,27,14,6,26,10,2,25,7,2]],
["MX","Oaxaca","Oaxaca",[26,9,1,28,11,1,29,12,3,31,15,6,30,16,9,27,17,14,27,16,12,27,15,15,26,16,15,26,14,7,26,11,2,26,9,1]],
["MX","Mérida","Mérida",[30,18,2,32,19,2,35,21,1,37,23,2,38,24,3,35,24,11,35,24,10,35,24,12,34,24,12,33,22,9,31,20,5,31,19,3]],
["DO","Punta Cana","Punta Cana",[29,21,9,29,21,9,29,21,7,30,22,7,31,23,9,31,24,8,32,25,9,32,24,11,32,24,9,32,23,10,30,23,12,29,22,10]],
["CU","Havana","La Habana",[27,16,2,28,17,3,29,17,2,31,19,2,31,21,6,32,23,12,33,23,10,33,23,11,32,23,8,30,21,6,29,19,4,27,17,3]],
["JM","Montego Bay","Montego Bay",[30,22,5,31,22,4,31,23,4,32,24,5,33,24,8,33,25,6,34,25,6,34,25,8,33,25,9,33,25,10,32,24,8,31,23,7]],
["BS","Nassau","Nasáu",[27,19,4,28,19,4,28,20,3,30,22,6,31,23,7,32,25,11,33,25,11,33,26,12,33,25,12,31,24,9,29,22,7,28,20,5]],
["AW","Aruba","Aruba",[30,25,7,31,25,4,31,25,3,32,26,1,32,27,2,33,27,4,33,27,4,33,27,4,33,27,5,33,27,8,32,26,10,31,25,11]],
["GB","London","Londres",[8,2,11,10,3,11,12,4,9,16,5,7,19,9,8,22,12,8,24,14,7,23,14,8,21,11,8,17,9,10,12,5,11,9,4,11]],
["GB","Edinburgh","Edimburgo",[7,1,12,8,2,11,10,3,10,12,4,8,15,7,10,18,10,10,20,12,13,19,12,11,17,10,10,14,7,13,10,3,11,8,2,13]],
["IE","Dublin","Dublín",[8,2,12,9,3,13,11,3,12,13,5,11,16,8,11,19,10,10,20,12,12,20,11,12,18,10,12,15,8,13,11,5,13,9,3,13]],
["FR","Paris","París",[8,3,10,10,3,10,14,5,9,18,8,7,21,11,9,25,15,9,27,16,6,26,16,7,23,13,8,18,10,10,12,6,10,9,4,12]],
["FR","Nice","Niza",[14,6,5,14,6,7,16,9,5,18,11,6,21,15,5,25,19,4,28,22,1,28,22,2,25,19,4,22,15,7,18,10,8,15,7,6]],
["NL","Amsterdam","Ámsterdam",[7,1,13,8,1,12,11,3,9,14,5,9,18,9,9,21,12,10,23,14,10,23,14,11,20,11,11,16,8,13,10,5,14,8,3,15]],
["BE","Brussels","Bruselas",[6,1,12,8,2,11,11,3,9,15,5,8,18,8,8,22,12,9,24,13,9,23,13,10,20,11,8,16,8,9,10,5,11,8,3,13]],
["DE","Berlin","Berlín",[4,-1,11,6,-1,9,10,1,8,15,5,7,20,8,7,24,13,8,25,14,9,25,14,7,21,10,7,15,7,9,9,3,9,5,1,12]],
["DE","Munich","Múnich",[4,-1,12,6,-1,9,11,2,9,16,5,8,19,9,13,24,13,12,26,15,12,25,15,12,21,11,10,16,7,9,9,3,9,6,0,12]],
["AT","Vienna","Viena",[4,-1,10,7,1,8,12,3,6,17,7,7,21,11,11,26,16,8,28,17,9,28,17,7,22,13,7,16,8,7,10,4,7,5,1,8]],
["CZ","Prague","Praga",[2,-3,9,4,-2,7,9,0,5,14,3,6,19,7,9,23,12,10,25,13,10,25,13,10,20,9,7,14,5,7,7,1,7,4,-1,8]],
["HU","Budapest","Budapest",[5,-1,6,8,1,7,13,4,5,19,8,5,23,13,9,28,17,6,30,19,6,30,18,5,24,14,6,18,9,6,11,5,6,6,1,6]],
["PL","Krakow","Cracovia",[2,-5,10,5,-4,9,9,-2,7,15,3,9,19,8,11,24,12,10,26,14,11,25,13,9,20,10,10,15,5,8,9,1,8,4,-3,8]],
["CH","Zurich","Zúrich",[4,-1,12,6,0,9,11,2,9,15,5,10,18,9,13,23,13,12,25,15,11,25,15,11,20,11,9,15,8,10,8,3,10,5,0,12]],
["CH","Geneva","Ginebra",[6,-1,11,8,-1,9,12,2,8,17,5,8,20,9,11,25,13,10,28,15,7,27,15,7,22,11,8,17,7,9,10,3,10,7,0,11]],
["DK","Copenhagen","Copenhague",[4,-1,11,4,-1,9,7,0,7,12,3,6,17,8,7,21,12,7,23,14,9,22,14,9,19,11,9,13,8,10,9,4,10,6,1,13]],
["SE","Stockholm","Estocolmo",[1,-5,10,2,-4,8,6,-3,8,11,0,9,17,6,8,21,11,8,23,13,9,22,12,10,17,8,9,11,4,10,6,1,11,3,-3,11]],
["NO","Oslo","Oslo",[0,-5,10,1,-4,10,6,-2,7,12,2,7,17,7,9,21,11,11,23,14,12,21,12,12,17,9,10,10,4,11,5,0,11,1,-4,11]],
["NO","Tromsø","Tromsø",[-1,-6,14,-1,-5,14,1,-4,18,5,-1,15,10,3,12,14,6,11,17,9,11,16,9,12,12,6,14,6,1,15,2,-2,15,0,-4,14]],
["FI","Helsinki","Helsinki",[-2,-6,12,-1,-5,10,3,-3,7,8,2,8,15,7,7,20,12,7,22,15,8,21,14,10,16,10,9,10,5,10,5,1,12,2,-3,14]],
["FI","Rovaniemi","Rovaniemi (Laponia)",[-8,-17,9,-6,-16,9,-1,-13,7,5,-5,7,12,2,7,18,8,9,21,11,10,18,8,9,13,5,9,4,-1,10,-1,-8,10,-5,-13,11]],
["IS","Reykjavik","Reikiavik",[3,-2,15,4,-1,15,5,-1,13,7,1,12,10,4,12,13,7,11,15,9,11,15,9,11,12,6,14,8,3,13,5,0,14,3,-2,14]],
["IT","Rome","Roma",[13,4,7,14,4,8,16,6,7,19,8,5,23,12,5,28,16,2,30,19,2,31,19,2,27,16,5,23,13,7,19,9,10,15,5,8]],
["IT","Milan","Milán",[8,0,6,10,2,7,15,5,6,20,9,7,23,13,10,29,18,7,31,20,4,30,19,4,26,15,5,19,11,7,13,6,10,8,1,7]],
["IT","Venice","Venecia",[8,1,5,10,2,6,14,5,6,18,9,6,22,14,9,27,18,5,29,20,6,29,20,5,25,16,6,19,11,5,14,6,8,9,2,5]],
["IT","Florence","Florencia",[11,2,8,13,3,9,17,5,7,21,8,7,24,12,8,30,16,5,33,19,2,34,19,3,28,15,6,23,11,8,17,7,11,12,3,10]],
["IT","Naples","Nápoles",[13,4,8,14,4,9,17,6,6,20,8,6,24,12,5,29,17,3,32,20,2,32,19,1,29,17,6,24,13,6,19,9,11,15,5,6]],
["IT","Palermo (Sicily)","Palermo (Sicilia)",[15,10,7,15,9,7,17,10,6,19,13,4,22,16,3,27,20,1,30,23,1,30,23,1,28,21,3,24,18,6,20,14,8,17,11,8]],
["MT","Malta","Malta",[16,10,8,16,9,8,17,11,6,20,13,2,24,16,2,29,20,1,32,23,0,32,23,1,29,22,3,25,18,5,21,15,8,18,11,7]],
["GR","Athens","Atenas",[13,5,8,15,6,7,16,7,5,21,10,2,25,14,3,30,19,3,33,22,1,32,23,1,28,19,2,23,14,2,19,11,5,15,7,7]],
["GR","Santorini","Santorini",[15,10,11,15,11,10,17,12,10,20,14,7,24,17,6,28,22,3,30,24,1,30,24,0,28,22,2,23,18,5,20,15,8,16,12,10]],
["GR","Mykonos","Miconos",[13,10,5,14,11,4,16,12,3,19,14,1,23,17,0,27,21,0,29,23,0,29,24,0,27,21,0,22,18,1,19,15,2,15,11,5]],
["GR","Heraklion (Crete)","Heraclión (Creta)",[16,9,11,16,9,8,18,10,6,21,12,3,24,16,2,28,20,1,30,23,0,30,23,0,28,20,1,24,17,3,21,14,5,17,11,9]],
["GR","Rhodes","Rodas",[16,10,11,16,11,7,18,12,5,21,14,2,25,18,2,28,22,1,31,24,0,31,25,0,29,23,1,25,19,3,21,15,4,17,12,9]],
["TR","Istanbul","Estambul",[10,4,11,11,4,10,13,6,10,18,9,7,22,14,5,28,19,6,31,22,2,31,23,1,27,19,4,21,14,6,17,10,7,12,6,11]],
["TR","Antalya","Antalya",[15,6,11,17,7,9,19,8,6,23,12,4,27,16,3,31,20,2,35,24,0,35,24,0,32,21,2,27,16,3,22,11,6,17,8,10]],
["CY","Larnaca","Lárnaca",[18,8,9,18,8,6,20,9,4,24,12,3,28,17,1,31,20,0,34,23,0,34,24,0,32,21,0,29,18,2,24,14,3,20,10,8]],
["HR","Dubrovnik","Dubrovnik",[11,5,11,13,6,12,15,7,10,18,10,9,22,14,8,27,19,4,30,21,3,30,22,3,25,18,6,21,13,7,17,10,12,13,6,11]],
["HR","Split","Split",[12,4,9,13,5,9,16,7,7,19,10,8,23,14,8,29,19,5,32,21,4,32,21,3,27,17,7,22,13,8,18,10,11,14,6,10]],
["AL","Tirana","Tirana",[13,1,10,15,3,10,18,5,10,21,8,10,25,12,10,30,17,5,33,18,3,34,19,3,29,15,7,24,11,8,19,7,10,15,2,10]],
["PT","Lisbon","Lisboa",[15,8,10,16,8,10,18,10,10,20,12,9,23,14,6,25,16,6,28,18,2,29,18,2,27,17,4,23,15,8,18,11,10,15,9,9]],
["PT","Porto","Oporto",[14,6,10,15,7,9,16,8,10,19,10,9,21,12,7,22,14,5,24,15,2,24,15,2,24,14,4,22,13,8,17,10,12,15,8,10]],
["PT","Funchal (Madeira)","Funchal (Madeira)",[19,15,8,19,15,7,19,15,7,20,15,6,22,17,3,23,19,3,25,20,1,26,21,2,25,21,5,24,20,8,22,17,10,20,16,9]],
["ES","Madrid","Madrid",[10,3,6,13,4,6,16,6,7,19,9,8,24,12,5,29,17,4,34,20,1,33,20,1,27,16,3,21,12,7,14,7,7,11,4,5]],
["ES","Barcelona","Barcelona",[14,6,4,15,6,4,17,9,5,19,11,6,22,14,5,26,19,3,29,22,2,30,22,4,27,19,6,23,15,6,18,10,6,15,7,3]],
["ES","Valencia","Valencia",[18,5,2,18,6,3,20,8,5,22,10,5,25,14,3,29,18,3,31,21,2,32,22,2,29,18,4,26,14,4,21,9,6,18,6,2]],
["ES","Seville","Sevilla",[16,6,6,18,7,5,21,9,8,24,12,7,29,15,4,33,18,1,37,21,0,37,21,0,32,19,3,27,15,6,20,10,7,17,7,5]],
["ES","Málaga","Málaga",[18,8,5,18,9,5,20,10,7,22,13,5,25,16,3,29,19,1,32,22,0,32,23,0,29,20,2,25,16,4,21,12,5,18,9,4]],
["ES","Granada","Granada",[15,0,6,16,2,7,19,4,7,22,7,6,28,10,4,32,14,2,37,17,0,37,17,0,31,14,3,26,10,4,18,4,6,16,1,5]],
["ES","Bilbao","Bilbao",[14,5,15,15,5,14,17,7,12,19,9,11,21,11,11,24,14,9,26,16,7,27,16,7,25,14,10,23,12,10,17,9,16,15,7,13]],
["ES","Santiago de Compostela","Santiago de Compostela",[11,4,16,13,4,16,15,5,14,18,7,14,20,9,10,22,12,9,25,14,5,25,14,6,23,13,8,19,11,15,14,7,18,13,6,16]],
["ES","Mallorca","Mallorca",[16,9,6,16,9,6,18,10,6,20,13,5,23,16,3,27,20,2,30,23,1,31,23,2,28,21,5,25,17,5,20,13,8,18,10,4]],
["ES","Ibiza","Ibiza",[16,7,5,16,7,4,18,9,5,20,12,5,23,14,2,27,19,1,30,22,0,31,23,2,28,20,4,25,16,5,20,12,7,17,9,5]],
["ES","Menorca","Menorca",[15,7,8,15,7,7,16,8,6,19,10,5,22,13,4,27,18,2,30,21,1,30,21,2,27,19,5,24,16,5,19,12,10,16,8,7]],
["ES","Tenerife (south)","Tenerife (sur)",[23,15,1,23,15,2,23,15,1,24,16,1,25,18,0,26,19,0,28,20,0,30,22,0,28,21,1,28,20,2,26,18,2,24,16,2]],
["ES","Gran Canaria","Gran Canaria",[22,16,3,21,16,3,22,16,2,23,17,1,25,18,0,26,20,0,28,21,0,28,22,0,28,22,1,27,21,2,24,19,3,23,17,3]],
["ES","Lanzarote","Lanzarote",[22,14,2,22,14,3,24,15,2,25,16,1,26,18,0,27,19,0,29,21,0,31,22,0,29,21,0,28,20,2,25,18,4,23,16,2]],
["ES","Fuerteventura","Fuerteventura",[21,15,2,21,15,2,22,16,1,24,17,1,25,18,0,27,20,0,28,21,0,28,22,0,28,22,0,27,21,1,24,19,2,22,17,1]],
["MA","Marrakech","Marrakech",[21,6,3,22,7,4,24,10,5,27,13,3,31,16,2,34,18,0,39,21,1,39,22,1,34,19,1,30,17,2,24,11,4,21,7,3]],
["TN","Tunis","Túnez",[17,8,8,18,8,8,20,10,7,23,13,5,26,16,5,31,20,2,35,23,0,35,23,2,31,21,4,27,18,5,22,13,7,18,9,7]],
["EG","Cairo","El Cairo",[19,11,1,21,12,2,24,14,1,29,16,0,33,20,0,35,23,0,36,25,0,36,25,0,34,24,0,30,21,0,25,17,1,21,13,1]],
["EG","Hurghada (Red Sea)","Hurghada (mar Rojo)",[23,12,0,25,13,0,27,16,0,31,19,0,35,24,0,38,27,0,39,28,0,39,29,0,36,26,0,33,23,0,29,18,0,25,14,0]],
["ZA","Cape Town","Ciudad del Cabo",[28,17,2,28,17,2,26,15,3,24,12,3,21,10,6,19,8,9,18,7,7,19,8,9,20,9,6,23,12,3,24,14,4,26,16,2]],
["KE","Nairobi","Nairobi",[27,14,4,28,15,3,28,16,7,26,16,12,25,15,9,24,13,4,24,12,2,24,13,2,26,13,3,27,15,6,26,16,13,26,15,7]],
["TZ","Zanzibar","Zanzíbar",[33,25,6,33,25,4,33,25,9,31,25,16,30,24,12,30,23,4,29,23,4,30,22,5,30,22,5,31,23,7,31,24,14,32,25,12]],
["AE","Dubai","Dubái",[25,17,1,26,18,1,30,20,1,34,24,1,38,28,0,41,31,0,42,33,0,42,33,0,40,31,0,36,27,0,31,23,1,27,19,1]],
["QA","Doha","Doha",[23,16,1,25,16,1,28,19,2,34,24,1,39,29,1,43,31,0,43,33,0,42,33,0,40,31,0,36,27,1,30,23,2,25,18,1]],
["JO","Amman","Amán",[14,2,6,16,3,6,20,5,4,26,8,2,30,12,1,33,15,0,35,16,0,35,17,0,33,15,0,29,12,1,22,8,4,17,4,5]],
["IL","Tel Aviv","Tel Aviv",[19,9,8,20,10,6,22,11,4,26,14,2,29,18,1,31,21,0,32,24,0,33,25,0,32,23,0,30,20,2,26,15,5,21,11,6]],
["JP","Tokyo","Tokio",[10,1,4,11,2,6,15,6,9,20,10,10,25,15,9,27,19,12,31,24,12,32,25,9,28,21,13,23,15,10,17,10,7,12,4,5]],
["JP","Kyoto","Kioto",[9,1,6,10,1,7,15,4,9,20,9,10,26,14,8,29,19,11,33,24,12,34,25,9,30,21,10,24,14,8,18,8,6,11,3,6]],
["JP","Osaka","Osaka",[10,2,5,11,3,7,15,6,9,20,11,9,25,16,8,28,20,10,32,25,10,34,26,8,30,22,11,24,16,9,18,10,7,12,5,6]],
["JP","Sapporo","Sapporo",[-1,-12,16,0,-11,15,4,-4,14,11,2,12,17,7,11,20,12,13,24,17,13,25,19,14,23,14,11,16,6,12,9,0,14,2,-8,16]],
["KR","Seoul","Seúl",[2,-7,4,5,-4,5,12,2,5,18,8,7,24,13,7,28,19,8,30,23,13,30,23,13,27,18,7,20,10,5,12,3,7,3,-5,5]],
["CN","Beijing","Pekín",[3,-10,0,6,-7,3,15,0,2,22,7,3,28,13,5,32,19,8,33,22,11,32,21,10,27,15,7,20,6,4,11,-1,2,4,-8,1]],
["CN","Shanghai","Shanghái",[9,1,8,10,3,11,16,6,10,21,11,9,26,17,9,28,21,13,33,26,10,33,26,12,28,22,11,23,16,7,18,10,9,11,3,6]],
["HK","Hong Kong","Hong Kong",[20,14,3,21,15,4,24,18,5,27,21,8,30,25,10,32,27,15,33,27,13,33,27,13,32,27,10,30,24,5,26,20,4,21,15,3]],
["TH","Bangkok","Bangkok",[33,24,3,34,25,3,35,27,4,36,28,6,36,27,12,35,27,15,34,26,17,34,26,19,33,26,22,33,25,17,33,25,6,33,24,2]],
["TH","Phuket","Phuket",[32,23,8,33,23,5,34,24,6,34,24,11,33,24,20,32,24,19,32,24,18,31,24,19,31,24,21,31,23,21,32,23,18,32,23,9]],
["TH","Chiang Mai","Chiang Mai",[30,16,2,34,17,1,36,21,2,37,24,6,36,25,13,34,25,13,33,24,17,32,24,19,33,24,17,32,23,11,32,21,4,30,18,1]],
["ID","Bali","Bali",[31,25,16,31,25,15,31,25,11,31,25,6,31,25,3,30,25,3,29,24,3,29,24,2,30,24,2,31,25,4,32,25,8,31,25,14]],
["SG","Singapore","Singapur",[31,24,11,31,25,7,32,25,8,32,25,12,32,25,12,32,25,13,31,25,10,31,25,12,31,25,11,32,25,12,31,24,17,31,24,15]],
["MY","Kuala Lumpur","Kuala Lumpur",[32,24,10,33,24,7,33,24,10,33,25,11,33,25,10,32,24,10,32,24,11,32,24,11,32,24,12,32,24,14,32,24,19,32,24,15]],
["VN","Hanoi","Hanói",[20,14,6,22,16,6,24,19,7,28,22,8,32,25,11,34,27,11,34,26,13,33,26,14,32,25,12,30,22,9,27,20,6,22,15,4]],
["VN","Ho Chi Minh City","Ho Chi Minh",[32,23,4,34,23,3,35,25,3,35,26,9,35,26,18,33,25,21,33,25,22,33,25,20,32,25,22,32,24,21,32,24,15,32,23,8]],
["KH","Siem Reap (Angkor)","Siem Riep (Angkor)",[31,21,1,33,23,1,35,25,2,35,26,6,35,26,14,34,26,16,33,25,18,32,25,19,31,25,21,31,25,15,31,24,7,31,22,2]],
["PH","Manila","Manila",[31,23,4,32,23,2,33,24,2,35,26,2,35,27,8,33,26,14,32,25,15,32,25,16,32,25,18,32,25,13,32,25,10,31,24,9]],
["IN","Delhi","Delhi",[20,7,3,25,11,3,31,16,3,37,21,2,40,25,4,40,28,6,36,27,13,35,27,13,35,25,8,34,20,1,29,13,1,23,8,1]],
["IN","Mumbai","Bombay",[31,17,0,32,18,0,34,21,0,34,24,0,34,27,1,33,26,18,30,25,27,30,25,25,31,25,20,34,24,6,34,22,1,32,19,1]],
["LK","Colombo","Colombo",[32,22,2,33,23,2,32,24,4,32,25,7,31,26,12,31,26,12,30,26,6,30,26,5,30,25,11,30,24,13,31,23,14,31,23,6]],
["NP","Kathmandu","Katmandú",[19,4,1,21,6,2,25,10,4,28,13,7,29,16,11,30,20,14,29,21,22,29,20,19,28,19,13,27,15,3,23,9,0,19,5,0]],
["MV","Malé (Maldives)","Malé (Maldivas)",[31,26,2,31,27,2,32,27,3,32,27,3,32,27,9,32,27,4,31,27,6,31,26,6,31,26,7,31,26,9,31,26,9,31,26,6]],
["AU","Sydney","Sídney",[28,20,9,28,20,10,26,19,11,24,16,9,21,12,6,18,10,9,18,9,8,20,10,6,22,12,7,24,15,8,25,17,8,27,19,8]],
["AU","Melbourne","Melbourne",[28,15,5,27,14,4,25,13,5,21,10,7,17,8,8,14,6,8,14,6,8,15,6,9,18,7,8,21,9,9,23,11,8,25,13,7]],
["NZ","Auckland","Auckland",[24,16,7,25,16,7,23,14,7,21,13,10,18,10,13,16,8,13,15,7,15,16,8,14,17,9,14,18,11,10,20,13,9,23,15,8]],
["NZ","Queenstown","Queenstown",[22,9,7,22,9,7,20,7,7,16,4,7,12,2,10,9,-1,7,9,-1,8,11,0,7,13,1,9,16,3,8,18,6,8,21,8,7]],
["AR","Buenos Aires","Buenos Aires",[30,21,6,29,20,7,26,19,5,23,16,7,19,12,5,17,9,3,15,8,5,17,10,5,20,12,5,22,14,7,26,17,6,29,19,7]],
["AR","Bariloche","Bariloche",[25,8,3,25,7,3,22,4,4,16,2,6,12,0,9,8,-1,12,7,-2,11,9,-2,11,12,-1,7,16,1,5,20,4,3,23,6,3]],
["UY","Montevideo","Montevideo",[29,18,5,28,18,7,26,16,7,23,13,7,19,10,6,17,7,5,16,6,7,18,7,6,19,9,6,21,12,6,25,14,6,28,16,6]],
["BR","Rio de Janeiro","Río de Janeiro",[33,24,8,33,24,6,31,23,6,29,22,4,27,19,4,27,18,4,27,17,2,27,17,4,28,19,5,29,21,6,29,21,9,31,23,8]],
["BR","São Paulo","São Paulo",[29,20,16,29,20,14,28,19,12,26,18,5,24,15,4,23,14,4,23,14,3,24,14,3,26,16,5,26,17,8,26,17,9,28,19,11]],
["BR","Salvador","Salvador de Bahía",[30,25,6,31,25,6,31,25,7,30,25,11,29,24,14,28,23,13,28,23,11,27,22,10,28,23,7,29,24,4,29,24,6,30,25,4]],
["CL","Santiago","Santiago",[31,14,0,31,14,0,30,11,0,25,8,1,21,5,2,17,3,4,17,2,2,18,4,2,21,6,1,24,8,1,28,10,0,30,12,0]],
["PE","Lima","Lima",[26,21,1,28,22,1,27,21,1,25,19,0,22,18,1,21,17,2,20,16,3,19,15,3,19,15,2,21,16,2,22,17,1,24,19,1]],
["PE","Cusco (Machu Picchu)","Cuzco (Machu Picchu)",[20,8,16,20,8,16,20,8,13,21,6,7,21,4,2,21,2,1,21,1,1,22,3,1,22,5,3,22,7,8,22,8,9,21,8,16]],
["CO","Bogotá","Bogotá",[21,7,3,21,8,6,20,10,8,20,10,11,20,10,12,20,10,10,19,9,8,19,9,7,20,8,7,20,9,9,20,10,9,20,8,6]],
["CO","Cartagena","Cartagena",[32,24,0,32,24,0,32,25,0,32,26,2,33,26,5,33,26,8,33,26,7,33,26,8,33,26,9,32,25,11,32,25,8,32,25,3]],
["CO","Medellín","Medellín",[28,18,6,28,18,7,28,18,8,28,18,12,28,18,13,28,18,9,29,18,7,29,18,9,28,18,10,27,18,11,27,18,12,27,18,8]],
["EC","Quito","Quito",[23,11,10,22,11,13,22,11,15,22,11,14,23,11,11,23,11,4,23,11,2,24,11,3,24,11,5,23,11,12,23,11,12,23,11,8]],
["CR","San José","San José",[29,18,1,30,18,1,31,19,1,31,19,9,29,19,16,29,19,20,29,19,15,29,19,16,29,18,20,28,18,20,28,18,15,29,18,4]],
["CR","Liberia (Guanacaste)","Liberia (Guanacaste)",[34,20,0,35,21,0,35,21,0,36,22,2,34,23,10,32,23,14,33,23,9,33,22,13,32,22,17,31,22,15,32,21,9,33,21,1]],
["PA","Panama City","Ciudad de Panamá",[32,22,3,33,23,2,33,23,4,33,24,9,31,24,16,31,24,19,31,24,18,31,24,18,31,24,20,30,24,21,30,24,19,31,23,10]]];
// Cuánta ropa: a partir de 8 días se cuenta con una lavadora por el camino.
SV.pack=(d0,w)=>{const d=w?Math.min(d0,4):d0,n=Math.min(d,8);return{tops:n,under:Math.min(d+1,9),bottoms:Math.min(4,Math.max(1,Math.ceil(d/3))),wash:d>8}};
{
const $=i=>document.getElementById(i),KEY='everyday-travel';
const load=(k,d)=>{try{return{...d,...JSON.parse(localStorage.getItem(KEY)||'{}')[k]}}catch{return d}},save=(k,s)=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'{}');a[k]=s;localStorage.setItem(KEY,JSON.stringify(a))}catch{}};
const opt=(l,on)=>l.map(([v,x])=>`<option value="${v}"${v==on?' selected':''}>${x}</option>`).join('');
const nf=(v,l,d=1)=>v.toLocaleString(l,{maximumFractionDigits:d}),desc=a=>[...a].sort((x,y)=>y-x);
const TOL=.3; // cm: las aerolíneas redondean al pasar de pulgadas a centímetros
const cm=a=>a[1]=='in'?2.54:1,over=(bag,lim,k)=>desc(lim).map((v,i)=>bag[i]-v*k);

// ---------- maleta ----------
SV.mount.maleta=(el,lang)=>{
const E=lang=='es',A=SV.airlines;
const x=E?{a2:'Otra aerolínea del mismo viaje',nn:'Ninguna',kg:'Peso de la maleta llena, si lo sabes',opts:'Más opciones: otra aerolínea y peso',trip:'Para todo el viaje',al:(o,u)=>`Una maleta de hasta ${o} vale para arriba en todas${u?`, y una de hasta ${u}, para debajo del asiento`:''}.`,wOver:(n,t,v)=>`Pesa demasiado para ${n}: el límite es ${t} y te sobran ${v}.`,wOk:'De peso va bien.',wNo:n=>`${n} no da un límite de peso en las reglas que he leído.`,a:'Aerolínea',u:'Unidad',m:['Alto','Ancho','Fondo'],tip:'Mide con ruedas, asas y bolsillos llenos: así la miden en la puerta de embarque.',yesU:'Sí, debajo del asiento',yesO:'Sí, como maleta de cabina',no:'No, es demasiado grande',fill:'Pon las tres medidas de tu maleta',paid:n=>`Con ${n}, la maleta de arriba suele pagarse aparte o venir con una tarifa superior. Sin ella solo entra el bulto pequeño.`,fare:'Mira tu tarifa: las más baratas pueden dejarla fuera.',nou:n=>`${n} no da medidas para el bulto pequeño en las reglas que he leído. Tiene que caber debajo del asiento.`,small:(n,t)=>`Para llevarla debajo del asiento con ${n} le sobran ${t}.`,big:(n,t)=>`Pasa del límite de ${n} en ${t}. Tendrías que facturarla o llevar otra.`,s:['de alto','de ancho','de fondo'],and:' y ',w:(t,b)=>b?`El peso máximo entre los dos bultos es de ${t}.`:`Peso máximo: ${t}.`,lim:'límite',bag:'tu maleta',f:'De frente',p:'De lado',others:'Tu maleta con otras aerolíneas',see:'Ver la lista completa, una por una',sum:(a,b,c,no)=>`Debajo del asiento en ${a}, arriba en ${b} y no entra en ${c}${no?`: ${no}`:''}.`,more:n=>` y ${n} más`,st:['Debajo del asiento','Arriba','No entra'],src:(n,l)=>`Confirma la medida en <a href="${l}" target="_blank" rel="noopener">la web de ${n}</a> antes de volar, porque cambian a menudo.`,g:'Esta la he comprobado en dos guías de equipaje, no en la web de la aerolínea.'}
:{a2:'Another airline on the same trip',nn:'None',kg:'Weight of the packed bag, if you know it',opts:'More options: another airline and weight',trip:'For the whole trip',al:(o,u)=>`A bag up to ${o} works overhead on all of them${u?`, and one up to ${u} works under the seat`:''}.`,wOver:(n,t,v)=>`Too heavy for ${n}: the limit is ${t} and you are ${v} over.`,wOk:'The weight is fine.',wNo:n=>`${n} gives no weight limit in the rules I read.`,a:'Airline',u:'Unit',m:['Height','Width','Depth'],tip:'Include wheels, handles and full pockets. That is how it is measured at the gate.',yesU:'Yes, under the seat',yesO:'Yes, as a carry-on',no:'No, it is too big',fill:'Enter all three sides of your bag',paid:n=>`On ${n} the overhead bag usually costs extra or comes with a higher fare. Without it, only the small bag is included.`,fare:'Check your fare, since the cheapest ones may leave it out.',nou:n=>`${n} gives no size for the personal item in the rules I read. It has to fit under the seat.`,small:(n,t)=>`To go under the seat on ${n} it is ${t}.`,big:(n,t)=>`It is over the ${n} limit: ${t}. You would have to check it or take another bag.`,s:['too tall','too wide','too deep'],and:' and ',w:(t,b)=>b?`Both bags together can weigh up to ${t}.`:`Weight limit: ${t}.`,lim:'limit',bag:'your bag',f:'Front',p:'Side',others:'Your bag on other airlines',see:'See the full list, airline by airline',sum:(a,b,c,no)=>`Under the seat on ${a}, overhead on ${b}, too big on ${c}${no?`: ${no}`:''}.`,more:n=>` and ${n} more`,st:['Under the seat','Overhead','Too big'],src:(n,l)=>`Confirm it on <a href="${l}" target="_blank" rel="noopener">the ${n} site</a> before you fly, because sizes change often.`,g:'I checked this one in two luggage guides, not on the airline’s own page.'};
const s=load('maleta-'+lang,E?{a:'Ryanair',u:'cm',d:[55,40,20]}:{a:'American Airlines',u:'in',d:[22,14,9]});if(!A.some(a=>a[0]==s.a))s.a=A[0][0];
const sorted=[...A].sort((a,b)=>a[0].localeCompare(b[0]));
el.innerHTML=`<div class="two"><div><label for="ma">${x.a}<select id="ma">${opt(sorted.map(a=>[a[0],a[0]]),s.a)}</select></label><div class="g">${x.m.map((m,i)=>`<label for="m${i}">${m}<input id="m${i}" type="number" inputmode="decimal" min="0" step="any" value="${s.d[i]}"></label>`).join('')}</div><label for="mu">${x.u}<select id="mu">${opt([['cm','cm'],['in',E?'pulgadas':'in']],s.u)}</select></label><small>${x.tip}</small>${SV.h.extra(x.opts,[0,1].map(i=>`<label for="mb${i}">${x.a2}<select id="mb${i}">${opt([['',x.nn],...sorted.map(a=>[a[0],a[0]])],(s.b||[])[i]||'')}</select></label>`).join('')+`<label for="mk">${x.kg} (<span id="mkn">${s.u=='in'?'lb':'kg'}</span>)<input id="mk" type="number" inputmode="decimal" min="0" step="any" value="${s.kg||''}"></label>`,(s.b||[]).some(Boolean)||s.kg)}</div><div class="res" id="mr" aria-live="polite"></div></div><div class="mine"><h2>${x.others}</h2><p id="msum"></p><details class="extra"><summary>${x.see}</summary><ul class="air" id="mo"></ul></details></div>`;
const out=()=>{const a=A.find(q=>q[0]==s.a),k=cm(a),bag=desc(s.d.map(v=>v*(s.u=='in'?2.54:1))),len=v=>s.u=='cm'?nf(v,lang)+' cm':nf(v/2.54,lang)+' in';
if(bag.some(v=>!(v>0))){$('mr').innerHTML=`<p class="big mid">${x.fill}</p>`;$('mo').innerHTML=$('msum').innerHTML='';return}
const ok=(q,i)=>q[i]&&over(bag,q[i],cm(q)).every(v=>v<=TOL),state=q=>ok(q,2)?0:ok(q,3)?1:2,z=state(a);
const tri=b=>b.map(v=>nf(s.u=='cm'?v:v/2.54,lang)).join(' × ')+(s.u=='cm'?' cm':' in');const by=i=>{const t=over(bag,a[i],k).map((v,n)=>v>TOL?`${len(v)} ${x.s[n]}`:'').filter(Boolean);return t.length>1?t.slice(0,-1).join(', ')+x.and+t.at(-1):t[0]};
const p=[];if(z==1)p.push(a[5]?x.paid(a[0]):x.fare);if(z==2)p.push(x.big(a[0],by(3)));if(z==1)p.push(a[2]?x.small(a[0],by(2)):x.nou(a[0]));if(a[4]&&z)p.push(x.w(a[4][1],a[4][2]));
const lbs=s.u=='in',wt=(+s.kg||0)*(lbs?.4536:1),trip=[a,...(s.b||[]).map(n=>A.find(q=>q[0]==n)).filter(Boolean)].filter((q,i,l)=>l.indexOf(q)==i);
if(wt)p.push(...trip.map(q=>q[4]&&(!q[4][2]||1)&&wt>q[4][0]+.05?`<span class="no">${x.wOver(q[0],q[4][1],nf((wt-q[4][0])/(lbs?.4536:1),lang,1)+(lbs?' lb':' kg'))}</span>`:!q[4]?x.wNo(q[0]):'').filter(Boolean));if(wt&&trip.every(q=>q[4]&&wt<=q[4][0]+.05))p.push(x.wOk);
let tr='';if(trip.length>1){const min=i=>trip.every(q=>q[i])?[0,1,2].map(j=>Math.min(...trip.map(q=>desc(q[i])[j]*cm(q)))):null,o=min(3),un=min(2),fl=v=>v.map(n=>nf(Math.floor((s.u=='cm'?n:n/2.54)*2+.1)/2,lang,1)).join(' × ')+(s.u=='cm'?' cm':' in');tr=`<h2 class="sub">${x.trip}</h2><table><tbody>${trip.map(q=>{const t=state(q);return`<tr><th scope="row">${q[0]}</th><td class="${['yes','yes','no'][t]}">${x.st[t]}</td></tr>`}).join('')}</tbody></table><p>${x.al(fl(o),un&&fl(un))}</p>`}
const L=desc(a[z?3:2]).map(v=>v*k),H=Math.max(L[0],bag[0]),W=Math.max(L[1],bag[1]),D=Math.max(L[2],bag[2]),c=z==2?'var(--no)':'var(--yes)';
const view=(ox,w,lw,t)=>`<rect x="${ox}" y="${H-bag[0]}" width="${w}" height="${bag[0]}" rx="3" fill="var(--c)"/><path d="M${ox+w*.3} ${H-bag[0]+5}h${w*.4}" stroke="var(--card)" stroke-width="1.6"/><rect x="${ox}" y="${H-L[0]}" width="${lw}" height="${L[0]}" fill="none" stroke="var(--ink)" stroke-width="1" stroke-dasharray="3 2"/><text x="${ox}" y="${H+7}" font-size="5" fill="currentColor">${t}</text>`;
$('mr').innerHTML=`<p class="big ${z==2?'no':'yes'}">${[x.yesU,x.yesO,x.no][z]}</p>${p.map(q=>`<p>${q}</p>`).join('')}${tr}<svg viewBox="-2 -3 ${W+D+34} ${H+14}" role="img" aria-label="${x.bag}: ${bag.map(len).join(' × ')}. ${x.lim}: ${L.map(len).join(' × ')}">${view(0,bag[1],L[1],x.f)}${view(W+14,bag[2],L[2],x.p)}</svg><p class="key"><i></i>${x.bag}, ${tri(bag)}</p><p class="key"><i class="o"></i>${x.lim}, ${tri(L)}${a[1]==s.u?'':` (${a[z?3:2].join(' × ')} ${a[1]})`}</p><p><small>${x.src(a[0],a[7])}${a[6]?' '+x.g:''}</small></p>`;
$('mo').innerHTML=sorted.filter(q=>q!=a).map(q=>{const t=state(q);return`<li><b>${q[0]}</b><span class="${['yes','yes','no'][t]}">${x.st[t]}</span></li>`}).join('');const rest=sorted.filter(q=>q!=a),no=rest.filter(q=>state(q)==2).map(q=>q[0]);$('msum').textContent=x.sum(rest.filter(q=>state(q)==0).length,rest.filter(q=>state(q)==1).length,no.length,no.slice(0,6).join(', ')+(no.length>6?x.more(no.length-6):''));save('maleta-'+lang,s)};
el.oninput=e=>{const i=e.target.id;if(i=='ma')s.a=e.target.value;else if(i=='mu'){if(s.u!=e.target.value){const c=s.u=='cm'?1/2.54:2.54;s.u=e.target.value;s.d=s.d.map(v=>+(v*c).toFixed(1));s.d.forEach((v,n)=>$('m'+n).value=v);if(s.kg){s.kg=+(s.kg*(s.u=='in'?1/.4536:.4536)).toFixed(1);$('mk').value=s.kg}$('mkn').textContent=s.u=='in'?'lb':'kg'}}else if(/^mb/.test(i)){s.b=[...(s.b||['',''])];s.b[i[2]]=e.target.value}else if(i=='mk')s.kg=e.target.value;else if(/^m[0-2]$/.test(i))s.d[i[1]]=+e.target.value;out()};out()};

// ---------- equipaje ----------
SV.mount.equipaje=(el,lang)=>{
const E=lang=='es',P=SV.places,dn=new Intl.DisplayNames([lang],{type:'region',style:'short'}),cn=c=>c=='XX'?x.other:dn.of(c);
const x=E?{c:'País',p:'Ciudad o zona',m:'Mes',d:'Días',t:'Tipo de viaje',ts:[['city','Ciudad'],['beach','Playa'],['hike','Montaña'],['snow','Nieve'],['camp','Acampada'],['work','Trabajo'],['party','Boda o fiesta']],who:'Viajan contigo',by:'Un bebé',ki:'Un niño o niña',dr:'Voy en coche',lv:'Puedo lavar ropa allí',own:'Añade algo tuyo a la lista',ad:'Añadir',pr:'Imprimir',of:(a,b)=>`${a} de ${b} en la maleta`,opts:'Más opciones',wl:'Cuento con que lavarás ropa cada cuatro días.',cab:'Solo llevo equipaje de mano',other:'Otro sitio',man:[['hot','Calor'],['mild','Templado'],['cool','Fresco'],['cold','Frío'],['ice','Bajo cero']],mw:'Qué tiempo esperas',day:['Helará','Hará frío','Hará fresco','Tiempo templado','Hará calor','Hará mucho calor'],r:['Casi no llueve.','Puede llover algún día.','Llueve a menudo.'],rs:['Casi no nieva ni llueve.','Puede nevar o llover algún día.','Nieva o llueve a menudo.'],hl:(a,b)=>`De día, unos ${a}. De noche, unos ${b}.`,avg:'Es la media de los últimos años. Mira la previsión dos o tres días antes de salir.',ch:'Máxima y mínima media de cada mes',list:'Tu lista',copy:'Copiar la lista',ok:'Copiada',clr:'Desmarcar todo',wash:'A partir de 8 días cuento con que lavarás ropa una vez.',worn:'Las cantidades incluyen lo que llevas puesto.',big:'La noche refresca bastante: lleva capas.',G:['Ropa','Para el tiempo que hará','Aseo','Documentos y dinero','Aparatos','Para esta actividad','Para el bebé','Para el niño o la niña','Para el coche','Lo tuyo']}
:{c:'Country',p:'City or area',m:'Month',d:'Days',t:'Kind of trip',ts:[['city','City'],['beach','Beach'],['hike','Hiking'],['snow','Snow'],['camp','Camping'],['work','Work'],['party','Wedding or party']],who:'Traveling with you',by:'A baby',ki:'A child',dr:'Going by car',lv:'I can do laundry there',own:'Add something of your own',ad:'Add',pr:'Print',of:(a,b)=>`${a} of ${b} packed`,opts:'More options',wl:'I assume you wash clothes every four days.',cab:'Carry-on only',other:'Somewhere else',man:[['hot','Hot'],['mild','Mild'],['cool','Cool'],['cold','Cold'],['ice','Below freezing']],mw:'Weather you expect',day:['Freezing','Cold','Cool','Mild','Warm','Very hot'],r:['It hardly ever rains.','It may rain on some days.','It rains often.'],rs:['Little snow or rain.','Some days of snow or rain.','Snow or rain is common.'],hl:(a,b)=>`Around ${a} by day and ${b} at night.`,avg:'This is the average of recent years. Check the forecast two or three days before you leave.',ch:'Average high and low for each month',list:'Your list',copy:'Copy the list',ok:'Copied',clr:'Untick all',wash:'Beyond 8 days I assume you will do laundry once.',worn:'Quantities include what you wear on the way.',big:'Nights cool down a lot, so bring layers.',G:['Clothes','For the weather','Toiletries','Documents and money','Electronics','For this trip','For the baby','For the child','For the car','Your own items']};
const MAN={hot:[31,22,4],mild:[22,13,5],cool:[14,7,7],cold:[6,0,8],ice:[-4,-11,8]};
const s=load('equipaje-'+lang,{c:E?'IT':'US',p:E?'Rome':'New York',m:new Date().getMonth(),d:5,t:'city',cab:false,w:'mild',k:[]});
const cs=[...new Set(P.map(p=>p[0]))].sort((a,b)=>cn(a).localeCompare(cn(b),lang)),inC=()=>P.filter(p=>p[0]==s.c).map(p=>[p[1],p[E?2:1]]).sort((a,b)=>a[1].localeCompare(b[1],lang)),mon=Array.from({length:12},(_,i)=>new Date(2024,i,1).toLocaleDateString(lang,{month:'long'}));
const deg=v=>E?v+' °C':`${Math.round(v*1.8+32)}°F (${v}°C)`;
const place=()=>s.c=='XX'?`<label for="ew">${x.mw}<select id="ew">${opt(x.man,s.w)}</select></label>`:`<label for="ep">${x.p}<select id="ep">${opt(inC(),s.p)}</select></label>`;
if(s.c!='XX'&&!inC().some(p=>p[0]==s.p))s.p=(inC()[0]||[])[0];
el.innerHTML=`<div class="two"><div><label for="ec">${x.c}<select id="ec">${opt([...cs.map(c=>[c,cn(c)]),['XX',x.other]],s.c)}</select></label><div id="epw">${place()}</div><div class="g2"><label for="em">${x.m}<select id="em">${opt(mon.map((m,i)=>[i,m[0].toUpperCase()+m.slice(1)]),s.m)}</select></label><label for="ed">${x.d}<input id="ed" type="number" inputmode="numeric" min="1" max="60" value="${s.d}"></label></div><p class="lab">${x.t}</p><div class="row" role="group">${x.ts.map(([v,t])=>`<button type="button" data-tt="${v}" aria-pressed="${v==s.t}">${t}</button>`).join('')}</div><label class="c"><input type="checkbox" id="eb"${s.cab?' checked':''}>${x.cab}</label>${SV.h.extra(x.opts,`<p class="lab">${x.who}</p>`+[['by',x.by],['ki',x.ki],['dr',x.dr],['lv',x.lv]].map(([k,l])=>SV.h.chk('e'+k,l,s[k])).join(''),s.by||s.ki||s.dr||s.lv)}</div><div class="res" id="er" aria-live="polite"></div></div><div class="mine print"><h2>${x.list}</h2><p id="eg"></p><div class="packs" id="el"></div><form class="addown" id="ef"><label for="eo">${x.own}<input id="eo" maxlength="60" autocomplete="off"></label><button>${x.ad}</button></form><div class="row"><button class="go" id="ey" type="button">${x.copy}</button><button id="ez" type="button" class="low">${x.clr}</button><button id="epr" type="button" class="low">${x.pr}</button></div><p><small id="en"></small></p></div>`;
let G=[];
const items=(hi,lo,rain,d)=>{const q=SV.pack(d,s.lv),L=x.G.map(()=>[]),a=(g,id,en,es,n)=>L[g].push([id,E?es:en,n||0]),T=s.t,sm=n=>Math.max(1,Math.min(n,Math.ceil((s.lv?Math.min(d,4):d)/3)));
const warm=hi>=24;
if(T=='work'){a(0,'shirt','Shirts or blouses','Camisas o blusas',Math.min(d,5));a(0,'tee',warm?'T-shirts':'Tops',warm?'Camisetas':'Camisetas o tops',sm(4))}else a(0,'tee',warm?'T-shirts or light tops':'Tops, some long-sleeved','Camisetas'+(warm?'':', alguna de manga larga'),q.tops);
if(hi>=24&&T!='work')a(0,'short','Shorts, skirts or light pants','Pantalones cortos, faldas o pantalón fino',q.bottoms);else a(0,'pants','Pants or jeans','Pantalones',Math.min(3,q.bottoms));
if(hi>=24&&lo<18&&T!='work')a(0,'long','Long pants for the evening','Pantalón largo para la noche',1);
a(0,'under','Underwear','Ropa interior',q.under);a(0,'socks','Socks','Calcetines',T=='beach'&&hi>=26?Math.min(3,q.under):q.under);a(0,'pj','Pajamas','Pijama',1);
a(0,'shoes',T=='hike'?'Hiking shoes':'Comfortable walking shoes',T=='hike'?'Botas o zapatillas de montaña':'Zapatos cómodos para andar',1);
if(T=='work')a(0,'dress','Dress shoes and jacket','Zapatos y chaqueta de vestir',1);if(T=='beach'||hi>=28)a(0,'swim','Swimsuit','Bañador',T=='beach'?2:1);if(T=='beach')a(0,'flip','Flip-flops and beach towel','Chanclas y toalla de playa',1);
if(hi<4){a(1,'coat','Insulated winter coat','Abrigo de invierno',1);a(1,'therm','Thermal base layers','Camiseta y malla térmicas',2);a(1,'boots','Warm waterproof boots','Botas impermeables y abrigadas',1)}else if(hi<12)a(1,'coat','Warm coat','Abrigo',1);else if(hi<20||lo<10)a(1,'jacket','Jacket','Chaqueta',1);else if(lo<20)a(1,'jacket','Light jacket','Chaqueta fina',1);
if(hi<8)a(1,'hat','Hat, gloves and scarf','Gorro, guantes y bufanda',1);
if(hi<20||lo<10)a(1,'sweater','Sweaters or fleeces','Jerséis o forros',hi<12?Math.min(3,1+Math.ceil(d/4)):Math.min(2,Math.ceil(d/3)));
if(rain>=4&&hi>3)a(1,'rain',T=='hike'?'Waterproof jacket':'Umbrella or rain jacket',T=='hike'?'Chubasquero':'Paraguas o chubasquero',1);
if(hi>=20||T=='beach'||T=='hike')a(1,'sun','Sunscreen','Crema solar',1);if(hi>=24||T=='beach')a(1,'cap','Sunglasses and sun hat','Gafas de sol y gorra o sombrero',1);if(hi>=24&&rain>=8)a(1,'bug','Insect repellent','Repelente de mosquitos',1);
if(T=='hike'){a(1,'pack','Daypack and water bottle','Mochila pequeña y botella',1);a(1,'aid','Blister plasters','Tiritas para ampollas',1)}
a(2,'teeth','Toothbrush and toothpaste','Cepillo y pasta de dientes');a(2,'deo','Deodorant','Desodorante');a(2,'wash','Shampoo and soap','Champú y gel');a(2,'meds','Your medication','Tu medicación');
if(s.cab)a(2,'liq','Clear bag with liquids of 100 ml (3.4 oz) or less','Bolsa transparente con líquidos de 100 ml como máximo');
a(3,'id','ID or passport, still valid','DNI o pasaporte en vigor');a(3,'tick','Tickets and bookings','Billetes y reservas');a(3,'card','Cards and some cash','Tarjetas y algo de efectivo');a(3,'ins','Travel or health insurance','Seguro o tarjeta sanitaria');
a(4,'phone','Phone and charger','Móvil y cargador');a(4,'bank','Power bank, in the cabin and never checked','Batería externa, en cabina y nunca facturada');a(4,'plug','Plug adapter if sockets differ','Adaptador si los enchufes son distintos');if(T=='work')a(4,'lap','Laptop and charger','Portátil y cargador');
if(T=='snow'){a(5,'sno1','Waterproof jacket and pants','Chaqueta y pantalón impermeables');a(5,'sno2','Goggles, helmet and ski gloves','Gafas de ventisca, casco y guantes de nieve');a(5,'sno3','Thick ski socks','Calcetines gruesos de nieve',Math.min(4,q.under));if(hi>=4)a(5,'sno4','Thermal base layers','Camiseta y malla térmicas',2);a(5,'sno5','High SPF sunscreen and lip balm','Crema solar de protección alta y protector labial')}
if(T=='camp'){a(5,'cam1','Tent, pegs and mallet','Tienda, piquetas y maza');a(5,'cam2','Sleeping bag and mat','Saco y esterilla');a(5,'cam3','Headlamp and spare batteries','Frontal y pilas de repuesto');a(5,'cam4','Water bottle and something to cook with','Botella de agua y algo para cocinar');a(5,'cam5','First aid kit','Botiquín');a(5,'cam6','Trash bags','Bolsas de basura')}
if(T=='party'){a(5,'par1','Outfit, pressed and in a garment bag','Ropa de fiesta planchada y en funda');a(5,'par2','Dress shoes','Zapatos de vestir');a(5,'par3','Belt, tie, bag or jewelry','Cinturón, corbata, bolso o joyas');a(5,'par4','Gift or card','Regalo o tarjeta');a(5,'par5','Small sewing kit and stain wipes','Costurero pequeño y toallitas quitamanchas')}
if(s.by){a(6,'bab1','Diapers and wipes for the trip, more bought there','Pañales y toallitas para el viaje, el resto allí');a(6,'bab2','Changes of clothes','Mudas',Math.min(d+2,10));a(6,'bab3','Bottles, milk or food','Biberones, leche o comida');a(6,'bab4','Carrier or stroller','Mochila portabebés o carrito');a(6,'bab5','Blanket and favorite toy','Manta y su juguete favorito');a(6,'bab6','Their ID or passport and health card','Su DNI o pasaporte y tarjeta sanitaria')}
if(s.ki){a(7,'kid1','Sets of clothes','Mudas completas',Math.min(d+1,9));a(7,'kid2','Snacks and water','Algo de comer y agua');a(7,'kid3','Games, book or tablet with headphones','Juegos, libro o tableta con auriculares');a(7,'kid4','Their ID or passport and health card','Su DNI o pasaporte y tarjeta sanitaria');a(7,'kid5','A note with your phone number in their pocket','Un papel con tu teléfono en su bolsillo')}
if(s.dr){a(8,'car1','License, registration and insurance','Carné, papeles del coche y seguro');a(8,'car2','Phone mount and car charger','Soporte y cargador para el coche');a(8,'car3','Water and snacks','Agua y algo de comer');a(8,'car4','Spare tire or repair kit, checked','Rueda de repuesto o kit, revisados')}
for(const o of s.own||[])L[9].push(['own'+o,o,0]);
return L};
const prog=()=>{const all=G.flat().map(q=>q[0]);$('eg').textContent=x.of(all.filter(k=>s.k.includes(k)).length,all.length)};
const out=()=>{const p=P.find(q=>q[0]==s.c&&q[1]==s.p),v=s.c=='XX'?MAN[s.w]:p[3].slice(s.m*3,s.m*3+3),[hi,lo,rain]=v,d=Math.max(1,Math.min(60,Math.round(+s.d)||1));
const lv=hi<3?0:hi<10?1:hi<18?2:hi<25?3:hi<32?4:5,rl=rain<4?0:rain<9?1:2,snow=hi<=3;
let ch='';if(p&&s.c!='XX'){const n=Array.from({length:12},(_,i)=>p[3].slice(i*3,i*3+2)),t=Math.max(...n.map(q=>q[0])),b=Math.min(...n.map(q=>q[1])),y=q=>14+(t-q)/(t-b||1)*70,f=q=>E?q+'°':Math.round(q*1.8+32)+'°';
ch=`<svg viewBox="0 0 312 112" role="img" aria-label="${x.ch}. ${n.map((q,i)=>`${mon[i]}: ${f(q[0])}, ${f(q[1])}`).join('; ')}">${n.map((q,i)=>`<g${i==s.m?'':' opacity=".38"'}><rect x="${i*26+7}" y="${y(q[0])}" width="12" height="${Math.max(3,y(q[1])-y(q[0]))}" rx="4" fill="var(--c)"/></g>${i==s.m?`<text x="${i*26+13}" y="${y(q[0])-4}" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">${f(q[0])}</text><text x="${i*26+13}" y="${y(q[1])+11}" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">${f(q[1])}</text>`:''}<text x="${i*26+13}" y="109" text-anchor="middle" font-size="10"${i==s.m?' font-weight="700"':''} fill="currentColor">${mon[i][0].toUpperCase()}</text>`).join('')}</svg><small>${x.ch}</small>`}
$('er').innerHTML=`<p class="big">${x.day[lv]}</p><p>${x.hl(deg(hi),deg(lo))} ${(snow?x.rs:x.r)[rl]}${hi>=18&&hi-lo>=13&&lo<18?' '+x.big:''}</p>${ch}${p&&s.c!='XX'?`<p><small>${x.avg}</small></p>`:''}`;
G=items(hi,lo,rain,d);$('el').innerHTML=G.map((g,i)=>g.length?`<fieldset><legend>${x.G[i]}</legend>${g.map(([id,t,n])=>`<label class="c"><input type="checkbox" data-k="${id}"${s.k.includes(id)?' checked':''}><span>${t}</span>${n>1?`<b>${n}</b>`:''}${i==9?`<button type="button" class="x" data-od="${id}" aria-label="${E?'Quitar':'Remove'}: ${t}">×</button>`:''}</label>`).join('')}</fieldset>`:'').join('');
$('en').textContent=x.worn+(s.lv?' '+x.wl:SV.pack(d).wash?' '+x.wash:'');prog();save('equipaje-'+lang,s)};
el.oninput=e=>{const i=e.target.id,v=e.target.value,k=e.target.dataset.k;if(k){s.k=e.target.checked?[...s.k,k]:s.k.filter(q=>q!=k);prog();save('equipaje-'+lang,s);return}
if(/^e(by|ki|dr|lv)$/.test(i)){s[i.slice(1)]=e.target.checked;return out()}
if(i=='ec'){s.c=v;if(v!='XX')s.p=inC()[0][0];$('epw').innerHTML=place()}else if(i=='ep')s.p=v;else if(i=='ew')s.w=v;else if(i=='em')s.m=+v;else if(i=='ed')s.d=v;else if(i=='eb')s.cab=e.target.checked;else return;out()};
$('ef').onsubmit=e=>{e.preventDefault();const v=$('eo').value.replace(/[<>&"]/g,'').trim();if(v&&!(s.own||[]).includes(v)){s.own=[...(s.own||[]),v];$('eo').value='';out()}};
el.onclick=async e=>{const t=e.target.dataset.tt;if(t){s.t=t;el.querySelectorAll('[data-tt]').forEach(o=>o.setAttribute('aria-pressed',o==e.target));out()}
if(e.target.id=='ez'){s.k=[];out()}if(e.target.id=='epr')print();if(e.target.dataset.od){s.own=s.own.filter(o=>'own'+o!=e.target.dataset.od);out()}
if(e.target.id=='ey'){const b=e.target;try{await navigator.clipboard.writeText(G.map((g,i)=>g.length?x.G[i]+'\n'+g.map(([,t,n])=>`- ${t}${n>1?': '+n:''}`).join('\n'):'').filter(Boolean).join('\n\n'));b.textContent=x.ok}catch{b.textContent='✕'}setTimeout(()=>b.textContent=x.copy,1600)}};out()};
}
