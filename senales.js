// Ilustraciones propias de estudio según las láminas 150 a 155 de CONASET.
const rojo='#e6112c', azul='#034785', negro='#111';
const trazo=(d,w=6,c=negro)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const forma=(d,c=negro)=>'<path d="'+d+'" fill="'+c+'"/>';
const texto=(s,y,t,c=negro)=>'<text x="50" y="'+y+'" font-family="Arial,sans-serif" font-weight="bold" font-size="'+t+'" text-anchor="middle" fill="'+c+'">'+s+'</text>';
const disco=(s,tachado=false)=>'<circle cx="50" cy="50" r="44" fill="white" stroke="'+rojo+'" stroke-width="10"/>'+s+(tachado?trazo('M19 19L81 81',10,rojo):'');
const obliga=s=>'<circle cx="50" cy="50" r="48" fill="'+azul+'" stroke="white" stroke-width="2"/>'+forma(s,'white');
const rombo=s=>'<path d="M50 2L98 50 50 98 2 50Z" stroke="white" stroke-width="4"/><path d="M50 2L98 50 50 98 2 50Z" stroke="#111" stroke-width="2.6" stroke-linejoin="round" fill="#ffd220"/>'+s;
const pare='<path fill="'+rojo+'" stroke="white" stroke-width="3" d="M30 3H70L97 30V70L70 97H30L3 70V30Z"/>'+texto('PARE',61,30,'white');
const auto=forma('M-15 7V-2L-11-11H11L15-2V7H12V11H7V7H-7V11H-12V7Z')+forma('M-10-3L-8-9H8L10-3Z','white');
const senales={
 pare,ceda:'<path d="M9 15H91L50 87Z" fill="white" stroke="white" stroke-width="15" stroke-linejoin="round"/><path d="M9 15H91L50 87Z" stroke="'+rojo+'" stroke-width="10" fill="white" stroke-linejoin="round"/>',
 entrada:disco(forma('M44 85V33H33L50 14 67 33H56V85Z'),true),
 izq:disco(forma('M17 41L38 24V35H56Q70 35 70 49V80H58V50Q58 47 54 47H38V58Z')+trazo('M19 81L81 19',10,rojo)),
 adelantar:disco('<g transform="translate(33 51)">'+auto+'</g><g transform="translate(67 51)">'+auto+'</g>',true),
 detener:disco(texto('E',76,72)+trazo('M19 81L81 19',10,rojo),true),
 min:'<rect x="18" y="2" width="64" height="96" rx="3" stroke="black" stroke-width="3" fill="white"/><g transform="translate(21 7) scale(.58)">'+disco(texto('40',68,53))+'</g>'+texto('MÍNIMA',84,12),
 altura:disco(forma('M39 14H61L50 24ZM39 86H61L50 76Z')+texto('4,2m',61,31)),
 eje:disco(texto('2 TON',36,15)+forma('M44 41H56L50 48ZM22 49H30V73H22ZM70 49H78V73H70ZM30 58H70V64H30Z')+'<circle cx="50" cy="61" r="8"/>'),
 ambos:'<rect x="2" y="29" width="96" height="42" stroke="white" stroke-width="2"/>'+forma('M11 50L33 34V43H67V34L89 50 67 66V57H33V66Z','white'),
 paso:obliga('M19 30L30 19 68 57 74 50 81 81 50 74 57 68Z'),
 vertice:obliga('M50 25L78 53 84 47 88 72 63 68 69 62 50 43 31 62 37 68 12 72 16 47 22 53Z'),
 luces:disco(forma('M52 33Q83 22 79 48Q78 63 52 65Z')+trazo('M44 35L22 43M44 43L22 51M44 51L22 59M44 59L22 67M44 67L22 75',5)),
 curva:rombo(forma('M30 71V45Q30 35 39 35H56V26L76 40 56 55V46H42V71Z')),
 viento:rombo(trazo('M39 75V33L71 40V47L39 54M45 35Q51 43 45 53M52 37Q57 43 52 51M60 38Q64 43 60 49',2)),
 bajada:rombo(forma('M27 62V41L75 62Z')+'<g transform="translate(54 44) rotate(24)">'+forma('M-19 1V-5H-12L-7-11H6L11-5H18V1Z')+'<circle cx="-11" r="4"/><circle cx="11" r="4"/></g>'),
 angosta:rombo(trazo('M41 23V76M60 23V43L68 55V76',5)),
 lomo:rombo(forma('M17 56V46H30Q50 31 70 46H83V56Z')),
 riel:rombo(forma('M27 38L38 27 49 38ZM51 38L62 27 73 38ZM27 62L38 73 49 62ZM51 62L62 73 73 62Z')+trazo('M18 50H82M23 44V56M32 44V56M41 44V56M50 44V56M59 44V56M68 44V56M77 44V56',4)),
 doble:rombo(forma('M32 29H40V63H46L36 76 26 63H32ZM60 71H68V37H74L64 24 54 37H60Z')),
 te:rombo(trazo('M24 39H76M50 39V78',11)),
 semaforo:rombo('<rect x="39" y="21" width="22" height="58" rx="2"/>'+[rojo,'#ffcd00','#008342'].map((c,i)=>'<circle cx="50" cy="'+(32+18*i)+'" r="7" fill="'+c+'"/>').join('')),
 prepare:rombo(forma('M41 32L50 22 59 32H54V38H46V32Z')+'<g transform="translate(30 40) scale(.4)">'+pare+'</g>')
};
function dibujo(k){return '<svg class="sign" role="img" aria-label="Señal de tránsito para interpretar" viewBox="-2 -2 104 104">'+senales[k]+'</svg>'}
