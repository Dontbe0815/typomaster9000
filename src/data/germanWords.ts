export const germanWords = {
  easy: [
    'der', 'die', 'das', 'und', 'mit', 'von', 'für', 'auf', 'ist', 'ein',
    'eine', 'nicht', 'so', 'ja', 'nein', 'Haus', 'Hund', 'Katze', 'Buch',
    'Tisch', 'Stuhl', 'Auto', 'Baum', 'Blume', 'Wasser', 'gut', 'schlecht',
    'groß', 'klein', 'alt', 'neu', 'rot', 'blau', 'grün', 'gelb', 'Tag',
    'Nacht', 'Jahr', 'Zeit', 'Mann', 'Frau', 'Kind', 'Hand', 'Auge', 'Mund',
    'Herz', 'Brot', 'Milch', 'Kaffee', 'Tee', 'Bier', 'Wein', 'Fisch',
    'Vogel', 'Wolf', 'Bär', 'Pferd', 'Kuh', 'Schwein', 'Huhn', 'Schaf'
  ],
  medium: [
    'Schule', 'Lehrer', 'Freund', 'Familie', 'Wohnung', 'Straße', 'Stadt',
    'Land', 'Arbeit', 'Zeitung', 'essen', 'trinken', 'laufen', 'spielen',
    'lesen', 'schreiben', 'sprechen', 'hören', 'sehen', 'machen', 'schön',
    'hässlich', 'schnell', 'langsam', 'stark', 'schwach', 'warm', 'kalt',
    'hell', 'dunkel', 'Morgen', 'Abend', 'Woche', 'Monat', 'Sommer', 'Winter',
    'Frühling', 'Herbst', 'Wetter', 'Sonne', 'Regen', 'Schnee', 'Wind',
    'Wolke', 'Himmel', 'Erde', 'Feuer', 'Wasser', 'Stein', 'Holz', 'Metall',
    'Glas', 'Papier', 'Stoff', 'Leder', 'Plastik', 'Geld', 'Preis', 'Kosten',
    'kaufen', 'verkaufen', 'bezahlen', 'bestellen', 'kochen', 'backen',
    'waschen', 'putzen', 'schlafen', 'wachen', 'träumen', 'denken', 'glauben',
    'wissen', 'verstehen', 'lernen', 'studieren', 'arbeiten', 'ruhen'
  ],
  hard: [
    'Universität', 'Bibliothek', 'Restaurant', 'Krankenhaus', 'Bahnhof',
    'Flughafen', 'Supermarkt', 'Deutschland', 'Österreich', 'Schweiz',
    'Wissenschaft', 'Technologie', 'Geschichte', 'Literatur', 'Philosophie',
    'Mathematik', 'hervorragend', 'ausgezeichnet', 'wunderschön', 'fantastisch',
    'unglaublich', 'bemerkenswert', 'außergewöhnlich', 'fabelhaft', 'großartig',
    'herrlich', 'meisterhaft', 'perfekt', 'prächtig', 'sensationell',
    'hervorragend', 'toll', 'wunderbar', 'zauberhaft', 'atemberaubend',
    'einzigartig', 'furchtlos', 'glückselig', 'himmlisch', 'königlich',
    'liebenswert', 'märchenhaft', 'nobel', 'phantastisch', 'reichhaltig',
    'sagenhaft', 'traumhaft', 'überragend', 'vollkommen', 'weltklasse',
    'zeichenhaft', 'abenteuerlich', 'beeindruckend', 'charmant', 'delikat',
    'elegant', 'fesselnd', 'geheimnisvoll', 'harmonisch', 'inspirierend',
    'jugendlich', 'kraftvoll', 'lebendig', 'magisch', 'natürlich', 'optimistisch',
    'passioniert', 'qualifiziert', 'romantisch', 'sportlich', 'talentiert',
    'unabhängig', 'vielseitig', 'warmherzig', 'zielstrebig', 'aufregend',
    'bescheiden', 'dankbar', 'echt', 'freundlich', 'geduldig', 'hilfsbereit',
    'intelligent', 'jung', 'kindlich', 'lustig', 'mutig', 'nett', 'offen',
    'pünktlich', 'ruhig', 'sicher', 'treu', 'verantwortungsvoll', 'willig'
  ]
};

export const enemyConfigs = {
  basic: {
    type: 'basic' as EnemyType,
    health: 1,
    speed: 0.3,
    points: 10,
    color: '#00ff88',
    wordDifficulty: 'easy' as const,
    size: 40
  },
  scout: {
    type: 'scout' as EnemyType,
    health: 1,
    speed: 0.6,
    points: 20,
    color: '#ffff00',
    wordDifficulty: 'easy' as const,
    size: 35
  },
  tank: {
    type: 'tank' as EnemyType,
    health: 3,
    speed: 0.15,
    points: 50,
    color: '#ff4444',
    wordDifficulty: 'medium' as const,
    size: 55
  },
  boss: {
    type: 'boss' as EnemyType,
    health: 10,
    speed: 0.1,
    points: 500,
    color: '#ff00ff',
    wordDifficulty: 'hard' as const,
    size: 80
  }
};

import type { EnemyType } from '../types/game';
