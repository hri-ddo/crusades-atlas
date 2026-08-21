from __future__ import annotations

YEAR_MIN = 1095
YEAR_MAX = 1291
MAP_CENTER = (34.0, 38.0)
MAP_ZOOM = 4
SIDE_COLORS = {
    "christian": "#3b82f6",
    "byzantine": "#60a5fa",
    "muslim": "#f59e0b",
}

LOCATIONS = [
    {
        "id": "clermont",
        "name": "Clermont",
        "shortLabel": "Clermont, France",
        "chipLabel": "[1095] Clermont",
        "appearsYear": 1095,
        "yearsLabel": "1095",
        "coords": [45.78, 3.08],
        "overview": "At Clermont, Pope Urban II transformed a Byzantine request for military help into a wider armed pilgrimage to Jerusalem.",
        "background": "Byzantine emperor Alexios I had asked western Christians for soldiers after Seljuk advances in Anatolia. Reforming popes also sought to direct knightly violence toward a religious cause.",
        "keyEvent": "On 27 November 1095, Urban addressed a large crowd after the Council of Clermont and promised spiritual reward to those who took the cross.",
        "immediateResult": "Preachers carried the appeal across Europe. Nobles and ordinary pilgrims organized several armies that departed in 1096.",
        "significance": "The sermon launched the First Crusade and established the idea of crusading as an armed pilgrimage authorized by the Latin Church.",
        "memorableFact": "The famous cry “Deus vult!” is associated with Clermont, although surviving accounts were written after the speech and differ on Urban’s exact words.",
        "story": [
            "Pope Urban II calls the Council of Clermont and urges Western knights to aid Eastern Christians and reclaim Jerusalem.",
            "The cry “Deus vult!” (“God wills it!”) spreads across France, sparking the First Crusade.",
            "Pilgrimage, land hunger, and religious zeal fuse into a mass movement toward the Holy Land.",
        ],
        "leaders": {
            "christian": {
                "name": "Pope Urban II",
                "title": "Pontiff & preacher of the First Crusade",
                "side": "christian",
            },
            "muslim": {
                "name": "Seljuk Sultans",
                "title": "Fragmented Anatolian & Syrian rulers",
                "side": "muslim",
            },
        },
        "quiz": {
            "question": "In what year did Pope Urban II preach the First Crusade at Clermont?",
            "options": ["1066", "1095", "1147", "1187"],
            "correctIndex": 1,
            "explain": "Urban II’s Clermont sermon in November 1095 launched the First Crusade.",
        },
    },
    {
        "id": "constantinople",
        "name": "Constantinople",
        "shortLabel": "Constantinople",
        "chipLabel": "[1097] Constantinople",
        "appearsYear": 1097,
        "yearsLabel": "1097 / 1204",
        "coords": [41.01, 28.98],
        "overview": "Constantinople was the wealthy Byzantine gateway through which crusading armies entered Asia—and later the victim of the Fourth Crusade.",
        "background": "Emperor Alexios I needed western troops but feared large, independent armies near his capital. He demanded oaths that former Byzantine lands would be returned.",
        "keyEvent": "First Crusade leaders crossed the Bosporus in 1097. In 1204, a later crusade diverted to Constantinople, breached its walls, and sacked the Christian city.",
        "immediateResult": "The 1097 cooperation helped the crusaders move into Anatolia; the 1204 conquest created a short-lived Latin Empire and displaced the Byzantine court.",
        "significance": "The city reveals both cooperation and deep rivalry between Latin western and Greek eastern Christians. The sack permanently damaged their relationship and Byzantine power.",
        "memorableFact": "Constantinople’s great land walls had protected the city for centuries, making the crusaders’ capture in 1204 especially shocking.",
        "story": [
            "First Crusaders gather at the Byzantine capital; Emperor Alexios I seeks oaths and guides them into Asia Minor.",
            "The city is Europe’s greatest fortress and the gateway between West and East.",
            "In 1204 the Fourth Crusade sacks Constantinople—an infamous betrayal that weakens Byzantium forever.",
        ],
        "leaders": {
            "christian": {
                "name": "Alexios I Komnenos",
                "title": "Byzantine Emperor (First Crusade era)",
                "side": "christian",
            },
            "muslim": {
                "name": "Kilij Arslan I",
                "title": "Seljuk Sultan of Rûm (Anatolia)",
                "side": "muslim",
            },
        },
        "quiz": {
            "question": "Which crusade famously sacked Constantinople in 1204?",
            "options": ["First", "Second", "Third", "Fourth"],
            "correctIndex": 3,
            "explain": "The Fourth Crusade diverted to Constantinople and sacked the city in 1204.",
        },
    },
    {
        "id": "antioch",
        "name": "Antioch",
        "shortLabel": "Antioch, Syria",
        "chipLabel": "[1098] Antioch",
        "appearsYear": 1097,
        "yearsLabel": "1097–1098",
        "coords": [36.2, 36.17],
        "overview": "The exhausting siege of Antioch nearly destroyed the First Crusade before becoming one of its most dramatic victories.",
        "background": "Antioch controlled roads between Anatolia, Syria, and the Mediterranean. Its immense walls made a complete blockade difficult, while the besiegers suffered hunger and disease.",
        "keyEvent": "On 3 June 1098, Bohemond’s contact inside the city opened a tower to the crusaders. Days later, they were trapped by Kerbogha’s relief army but defeated it on 28 June.",
        "immediateResult": "Bohemond kept Antioch and founded a principality, despite earlier promises to restore Byzantine territory.",
        "significance": "Victory secured the crusaders’ route south and created one of four Latin crusader states, while worsening distrust with Byzantium.",
        "memorableFact": "During the crisis, crusaders claimed to discover the Holy Lance; belief in the relic helped rally the starving army, though its authenticity was disputed.",
        "story": [
            "Crusaders besiege Antioch for about eight months; starvation and disease nearly destroy the army.",
            "A traitor opens a tower; Bohemond of Taranto claims the city as Prince of Antioch.",
            "Days later, the crusaders defeat a relief army under Kerbogha—opening the road south to Jerusalem.",
        ],
        "leaders": {
            "christian": {
                "name": "Bohemond of Taranto",
                "title": "Norman prince; first Prince of Antioch",
                "side": "christian",
            },
            "muslim": {
                "name": "Kerbogha of Mosul",
                "title": "Atabeg leading the relief army",
                "side": "muslim",
            },
        },
        "quiz": {
            "question": "How long did the Siege of Antioch last (approx.)?",
            "options": ["About 2 weeks", "About 2 months", "About 8 months", "About 3 years"],
            "correctIndex": 2,
            "explain": "The siege ran from October 1097 to June 1098—roughly eight months.",
        },
    },
    {
        "id": "jerusalem",
        "name": "Jerusalem",
        "shortLabel": "Jerusalem",
        "chipLabel": "[1099] Jerusalem",
        "appearsYear": 1099,
        "yearsLabel": "1099 / 1187",
        "coords": [31.77, 35.22],
        "overview": "Jerusalem was the spiritual objective of the First Crusade and the symbolic center of the Latin kingdom created after its capture.",
        "background": "The Fatimids had taken Jerusalem from the Seljuks in 1098. When the crusaders arrived in June 1099, they lacked water, supplies, and enough soldiers for a long siege.",
        "keyEvent": "After building siege towers, crusaders entered the city on 15 July 1099. In October 1187, Jerusalem surrendered to Saladin after his victory at Hattin.",
        "immediateResult": "Godfrey of Bouillon became ruler of a new Latin polity. Saladin’s later recovery of the city prompted the Third Crusade.",
        "significance": "Control of Jerusalem shaped crusading memory for centuries and made the city a focal point of conflict, negotiation, and pilgrimage among three faiths.",
        "memorableFact": "Godfrey declined the title “king” and used “Advocate of the Holy Sepulchre”; his brother Baldwin accepted a royal crown the following year.",
        "story": [
            "On 15 July 1099 crusaders storm Jerusalem, founding the Latin Kingdom after a brutal sack.",
            "The city becomes the spiritual heart of the crusader states for nearly a century.",
            "Saladin retakes Jerusalem in 1187 after the Battle of Hattin, prompting the Third Crusade.",
        ],
        "leaders": {
            "christian": {
                "name": "Godfrey of Bouillon",
                "title": "Advocate of the Holy Sepulchre (1099)",
                "side": "christian",
            },
            "muslim": {
                "name": "Saladin (Salah ad-Din)",
                "title": "Ayyubid sultan; recaptures Jerusalem 1187",
                "side": "muslim",
            },
        },
        "quiz": {
            "question": "Who recaptured Jerusalem from the crusaders in 1187?",
            "options": ["Baybars", "Saladin", "Nur ad-Din", "Mehmed II"],
            "correctIndex": 1,
            "explain": "Saladin defeated the Kingdom of Jerusalem at Hattin and took the city in 1187.",
        },
    },
    {
        "id": "krak",
        "name": "Krak des Chevaliers",
        "shortLabel": "Krak des Chevaliers",
        "chipLabel": "[1142] Krak des Chevaliers",
        "appearsYear": 1142,
        "yearsLabel": "1142+",
        "coords": [34.76, 36.29],
        "overview": "Krak des Chevaliers was a Hospitaller fortress that guarded the Homs Gap and became an enduring symbol of crusader military architecture.",
        "background": "The castle stood above a strategic corridor linking the Syrian interior with the Mediterranean coast. The Knights Hospitaller received it around 1142 and rebuilt it extensively.",
        "keyEvent": "Successive building campaigns created concentric defenses, massive towers, vaulted halls, and storage capable of sustaining a large garrison through a siege.",
        "immediateResult": "Krak helped the Hospitallers tax movement, watch nearby territory, and project power even when crusader manpower was limited.",
        "significance": "Its design demonstrates how military orders turned castles into administrative and economic centers, not merely isolated defensive posts.",
        "memorableFact": "Sultan Baybars captured Krak in 1271 after presenting its defenders with a forged letter ordering them to surrender.",
        "story": [
            "Given to the Knights Hospitaller around 1142, Krak becomes the greatest crusader castle in Syria.",
            "Its concentric walls control the Homs Gap—vital for trade and military movement.",
            "The fortress symbolizes permanent Latin settlement in the Levant until Mamluk conquest in 1271.",
        ],
        "leaders": {
            "christian": {
                "name": "Knights Hospitaller",
                "title": "Military order holding Krak from c.1142",
                "side": "christian",
            },
            "muslim": {
                "name": "Nur ad-Din / Baybars",
                "title": "Syrian & Mamluk pressure on the castle",
                "side": "muslim",
            },
        },
        "quiz": {
            "question": "Which military order held Krak des Chevaliers for most of the crusader period?",
            "options": ["Templars", "Teutonic Knights", "Hospitallers", "Franciscans"],
            "correctIndex": 2,
            "explain": "The Knights Hospitaller received and fortified Krak des Chevaliers from the 1140s.",
        },
    },
    {
        "id": "acre",
        "name": "Acre",
        "shortLabel": "Acre, Israel",
        "chipLabel": "[1291] Acre",
        "appearsYear": 1291,
        "yearsLabel": "1291",
        "coords": [32.93, 35.08],
        "overview": "Acre served as the main port and political center of the surviving crusader states until its fall in 1291.",
        "background": "After the loss of Jerusalem in 1187, Acre became the kingdom’s practical capital. Merchants, military orders, pilgrims, and rival European communities crowded its fortified quarters.",
        "keyEvent": "Mamluk sultan al-Ashraf Khalil began the final siege in April 1291. His army broke through the defenses on 18 May after weeks of bombardment and assault.",
        "immediateResult": "Survivors fled by sea, while the remaining mainland strongholds were abandoned or captured soon afterward.",
        "significance": "Acre’s fall ended durable Latin rule on the Levantine mainland, although crusading plans and eastern Mediterranean bases continued.",
        "memorableFact": "The city’s last defense involved rival military orders and urban factions that had often competed with one another during Acre’s prosperous years.",
        "story": [
            "After Jerusalem fell, Acre became the capital of the remaining Kingdom of Jerusalem.",
            "In 1291 Mamluk forces under al-Ashraf Khalil storm the city in a final siege.",
            "Acre’s fall ends nearly two centuries of crusader states on the Levantine mainland.",
        ],
        "leaders": {
            "christian": {
                "name": "King Henry II of Cyprus",
                "title": "Nominal king during Acre’s last days",
                "side": "christian",
            },
            "muslim": {
                "name": "Al-Ashraf Khalil",
                "title": "Mamluk sultan who took Acre in 1291",
                "side": "muslim",
            },
        },
        "quiz": {
            "question": "What year marks the fall of Acre and the end of the mainland crusader states?",
            "options": ["1187", "1204", "1244", "1291"],
            "correctIndex": 3,
            "explain": "The Mamluk capture of Acre in 1291 ended the crusader presence on the Levant coast.",
        },
    },
]

ROUTES = [
    {
        "id": "first",
        "name": "1st Crusade",
        "color": "#f87171",
        "startYear": 1096,
        "endYear": 1099,
        "branches": [
            {
                "id": "lorraine",
                "name": "Godfrey of Bouillon",
                "path": [
                    [49.79, 5.07],
                    [49.45, 11.08],
                    [48.21, 16.37],
                    [44.82, 20.46],
                    [42.70, 23.32],
                    [41.01, 28.98],
                ],
            },
            {
                "id": "northern-france",
                "name": "Northern French armies",
                "path": [
                    [49.44, 1.10],
                    [48.86, 2.35],
                    [41.90, 12.50],
                    [41.12, 16.87],
                    [41.31, 19.45],
                    [41.01, 28.98],
                ],
            },
            {
                "id": "norman-italy",
                "name": "Bohemond's Normans",
                "path": [
                    [40.47, 17.24],
                    [41.12, 16.87],
                    [40.70, 19.96],
                    [41.31, 19.45],
                    [40.64, 22.94],
                    [41.01, 28.98],
                ],
            },
            {
                "id": "southern-france",
                "name": "Raymond of Toulouse",
                "path": [
                    [43.60, 1.44],
                    [45.46, 9.19],
                    [45.44, 12.33],
                    [44.12, 15.23],
                    [40.64, 22.94],
                    [41.01, 28.98],
                ],
            },
            {
                "id": "united-army",
                "name": "United army to Jerusalem",
                "path": [
                    [41.01, 28.98],
                    [40.43, 29.72],
                    [39.92, 32.85],
                    [37.87, 32.48],
                    [36.20, 36.17],
                    [34.73, 36.52],
                    [33.89, 35.50],
                    [31.77, 35.22],
                ],
            },
        ],
    },
    {
        "id": "second",
        "name": "2nd Crusade",
        "color": "#a78bfa",
        "startYear": 1147,
        "endYear": 1149,
        "branches": [
            {
                "id": "conrad",
                "name": "Conrad III's army",
                "path": [
                    [49.45, 11.08],
                    [48.21, 16.37],
                    [47.50, 19.04],
                    [44.82, 20.46],
                    [42.70, 23.32],
                    [41.01, 28.98],
                    [40.43, 29.72],
                    [39.92, 32.85],
                ],
            },
            {
                "id": "louis",
                "name": "Louis VII's army",
                "path": [
                    [48.86, 2.35],
                    [48.14, 11.58],
                    [47.50, 19.04],
                    [41.01, 28.98],
                    [38.42, 27.14],
                    [36.90, 30.70],
                    [36.20, 36.17],
                    [33.51, 36.30],
                ],
            },
            {
                "id": "northern-fleet",
                "name": "Northern fleet via Lisbon",
                "path": [
                    [50.37, -4.14],
                    [38.72, -9.14],
                    [36.72, -4.42],
                    [38.12, 13.36],
                    [32.93, 35.08],
                ],
            },
        ],
    },
    {
        "id": "third",
        "name": "3rd Crusade",
        "color": "#34d399",
        "startYear": 1189,
        "endYear": 1192,
        "branches": [
            {
                "id": "richard",
                "name": "Richard I's fleet",
                "path": [
                    [51.13, 1.31],
                    [43.30, 5.37],
                    [38.12, 13.36],
                    [35.17, 33.36],
                    [32.93, 35.08],
                    [32.05, 34.75],
                ],
            },
            {
                "id": "philip",
                "name": "Philip II's fleet",
                "path": [
                    [48.86, 2.35],
                    [44.41, 8.93],
                    [38.12, 13.36],
                    [32.93, 35.08],
                ],
            },
            {
                "id": "frederick",
                "name": "Frederick Barbarossa",
                "path": [
                    [49.45, 11.08],
                    [48.21, 16.37],
                    [44.82, 20.46],
                    [42.70, 23.32],
                    [41.01, 28.98],
                    [39.92, 32.85],
                    [37.87, 32.48],
                    [36.38, 33.93],
                ],
            },
            {
                "id": "levant-coast",
                "name": "Coastal campaign",
                "path": [
                    [32.93, 35.08],
                    [32.70, 34.95],
                    [32.05, 34.75],
                    [31.90, 34.80],
                ],
            },
        ],
    },
    {
        "id": "fourth",
        "name": "4th Crusade",
        "color": "#38bdf8",
        "startYear": 1202,
        "endYear": 1204,
        "branches": [
            {
                "id": "venetian-fleet",
                "name": "Venetian-led fleet",
                "path": [
                    [45.44, 12.33],
                    [44.12, 15.23],
                    [39.62, 19.92],
                    [40.64, 22.94],
                    [41.01, 28.98],
                ],
            },
        ],
    },
    {
        "id": "fifth",
        "name": "5th Crusade",
        "color": "#fb923c",
        "startYear": 1217,
        "endYear": 1221,
        "branches": [
            {
                "id": "hungarian-austrian",
                "name": "Hungarian-Austrian contingent",
                "path": [
                    [48.21, 16.37],
                    [45.44, 12.33],
                    [35.17, 33.36],
                    [32.93, 35.08],
                ],
            },
            {
                "id": "northern-fleet",
                "name": "Northern European fleet",
                "path": [
                    [51.13, 1.31],
                    [38.72, -9.14],
                    [38.12, 13.36],
                    [32.93, 35.08],
                ],
            },
            {
                "id": "egypt-campaign",
                "name": "Egypt campaign",
                "path": [
                    [32.93, 35.08],
                    [31.42, 31.81],
                    [31.04, 31.38],
                ],
            },
        ],
    },
    {
        "id": "sixth",
        "name": "6th Crusade",
        "color": "#eab308",
        "startYear": 1228,
        "endYear": 1229,
        "branches": [
            {
                "id": "frederick-ii",
                "name": "Frederick II's expedition",
                "path": [
                    [40.63, 17.94],
                    [35.17, 33.36],
                    [32.93, 35.08],
                    [32.05, 34.75],
                    [31.77, 35.22],
                ],
            },
        ],
    },
    {
        "id": "seventh",
        "name": "7th Crusade",
        "color": "#ec4899",
        "startYear": 1248,
        "endYear": 1254,
        "branches": [
            {
                "id": "louis-ix-egypt",
                "name": "Louis IX's expedition",
                "path": [
                    [43.57, 4.19],
                    [38.12, 13.36],
                    [35.17, 33.36],
                    [31.42, 31.81],
                    [31.04, 31.38],
                    [32.93, 35.08],
                ],
            },
        ],
    },
    {
        "id": "eighth",
        "name": "8th Crusade",
        "color": "#14b8a6",
        "startYear": 1270,
        "endYear": 1270,
        "branches": [
            {
                "id": "louis-ix-tunis",
                "name": "Louis IX's Tunis expedition",
                "path": [
                    [43.57, 4.19],
                    [39.22, 9.12],
                    [37.50, 10.55],
                    [36.81, 10.18],
                ],
            },
        ],
    },
    {
        "id": "ninth",
        "name": "9th Crusade",
        "color": "#94a3b8",
        "startYear": 1271,
        "endYear": 1272,
        "branches": [
            {
                "id": "edward",
                "name": "Lord Edward's expedition",
                "path": [
                    [51.13, 1.31],
                    [43.30, 5.37],
                    [38.12, 13.36],
                    [35.17, 33.36],
                    [32.93, 35.08],
                    [32.50, 34.89],
                ],
            },
        ],
    },
]

TERRITORY_CHECKPOINTS = [
    {
        "year": 1095,
        "polygons": [
            {
                "id": "byz-1095",
                "side": "byzantine",
                "name": "Byzantine Western Anatolia",
                "controller": "Byzantine Empire under Alexios I",
                "periodLabel": "Checkpoint: 1095",
                "summary": "Byzantium retained the capital, Aegean coasts, and parts of western Anatolia while seeking western help against Seljuk expansion.",
                "positions": [
                    [41.5, 26.0],
                    [42.5, 29.0],
                    [41.2, 33.0],
                    [39.0, 30.0],
                    [38.5, 26.5],
                    [40.0, 24.5],
                ],
            },
            {
                "id": "seljuk-anatolia-1095",
                "side": "muslim",
                "name": "Sultanate of Rûm",
                "controller": "Seljuk Turks under Kilij Arslan I",
                "periodLabel": "Checkpoint: 1095",
                "summary": "The Seljuk Sultanate of Rûm controlled much of inland Anatolia after Byzantine defeats in the eleventh century.",
                "positions": [
                    [39.5, 30.5],
                    [40.5, 35.0],
                    [38.0, 38.0],
                    [36.0, 36.0],
                    [36.5, 32.0],
                    [38.0, 30.0],
                ],
            },
            {
                "id": "fatimid-levant-1095",
                "side": "muslim",
                "name": "Fatimid Southern Levant",
                "controller": "Fatimid Caliphate",
                "periodLabel": "Checkpoint: 1095",
                "summary": "Fatimid Egypt contested Palestine and the southern Levant with Seljuk rulers; control changed rapidly before the crusaders arrived.",
                "positions": [
                    [34.5, 34.0],
                    [34.0, 36.5],
                    [31.0, 36.0],
                    [30.5, 34.2],
                    [32.0, 33.5],
                    [33.5, 33.8],
                ],
            },
        ],
    },
    {
        "year": 1099,
        "polygons": [
            {
                "id": "byz-1099",
                "side": "byzantine",
                "name": "Byzantine Recovery",
                "controller": "Byzantine Empire under Alexios I",
                "periodLabel": "Checkpoint: 1099",
                "summary": "Cooperation with the First Crusade helped Byzantium recover important towns and coastal areas in western Anatolia.",
                "positions": [
                    [41.5, 26.0],
                    [42.5, 29.0],
                    [41.0, 32.0],
                    [39.2, 29.5],
                    [38.8, 26.5],
                    [40.0, 24.5],
                ],
            },
            {
                "id": "crusader-states-1099",
                "side": "christian",
                "name": "Early Crusader States",
                "controller": "Latin principalities and the Kingdom of Jerusalem",
                "periodLabel": "Checkpoint: 1099",
                "summary": "New Latin-ruled territories formed along a narrow corridor from Antioch toward Jerusalem; their borders remained fluid and contested.",
                "positions": [
                    [36.5, 35.5],
                    [36.4, 36.8],
                    [34.8, 36.6],
                    [33.2, 35.8],
                    [31.5, 35.6],
                    [31.4, 34.6],
                    [33.0, 34.5],
                    [35.0, 35.0],
                ],
            },
            {
                "id": "muslim-inland-1099",
                "side": "muslim",
                "name": "Syrian Muslim Principalities",
                "controller": "Seljuk and local rulers",
                "periodLabel": "Checkpoint: 1099",
                "summary": "Damascus, Aleppo, Mosul, and local rulers remained politically divided inland, limiting a coordinated response to the First Crusade.",
                "positions": [
                    [36.5, 37.2],
                    [35.5, 39.0],
                    [32.5, 38.5],
                    [31.0, 36.5],
                    [33.0, 36.2],
                    [35.5, 36.5],
                ],
            },
        ],
    },
    {
        "year": 1144,
        "polygons": [
            {
                "id": "byz-1144",
                "side": "byzantine",
                "name": "Byzantine Aegean Realm",
                "controller": "Komnenian Byzantine Empire",
                "periodLabel": "Checkpoint: 1144",
                "summary": "The Komnenian emperors held the Aegean heartland and continued to claim authority over former imperial lands farther east.",
                "positions": [
                    [41.5, 26.0],
                    [42.2, 28.5],
                    [40.8, 31.0],
                    [39.0, 29.0],
                    [38.8, 26.5],
                    [40.0, 24.5],
                ],
            },
            {
                "id": "crusader-1144",
                "side": "christian",
                "name": "Crusader States",
                "controller": "Jerusalem, Antioch, Tripoli, and Edessa remnants",
                "periodLabel": "Checkpoint: 1144",
                "summary": "Latin states controlled coastal strongholds and inland corridors, but the fall of Edessa in 1144 exposed their vulnerability.",
                "positions": [
                    [36.3, 35.4],
                    [36.2, 36.6],
                    [34.9, 36.5],
                    [33.3, 35.7],
                    [31.6, 35.5],
                    [31.5, 34.5],
                    [33.2, 34.4],
                    [35.0, 34.9],
                ],
            },
            {
                "id": "zengid-1144",
                "side": "muslim",
                "name": "Zengid Syria and Mesopotamia",
                "controller": "Imad ad-Din Zengi and allied rulers",
                "periodLabel": "Checkpoint: 1144",
                "summary": "Zengi united important inland centers and captured Edessa, the first crusader state to fall, helping trigger the Second Crusade.",
                "positions": [
                    [37.5, 37.0],
                    [37.0, 40.0],
                    [34.0, 40.0],
                    [33.0, 37.0],
                    [35.0, 36.8],
                    [36.5, 36.8],
                ],
            },
        ],
    },
    {
        "year": 1187,
        "polygons": [
            {
                "id": "byz-1187",
                "side": "byzantine",
                "name": "Byzantine Aegean Territory",
                "controller": "Byzantine Empire",
                "periodLabel": "Checkpoint: 1187",
                "summary": "Byzantium still centered on Constantinople and the Aegean, but its influence in the crusader states had weakened.",
                "positions": [
                    [41.3, 26.0],
                    [42.0, 28.5],
                    [40.5, 30.5],
                    [39.0, 28.5],
                    [38.8, 26.5],
                    [40.0, 24.5],
                ],
            },
            {
                "id": "crusader-coast-1187",
                "side": "christian",
                "name": "Crusader Coastal Remnants",
                "controller": "Surviving Latin lordships",
                "periodLabel": "After Hattin, 1187",
                "summary": "After Saladin's victory at Hattin, Latin control contracted sharply to a few fortified coastal enclaves.",
                "positions": [
                    [34.5, 35.5],
                    [34.2, 36.0],
                    [32.5, 35.3],
                    [32.4, 34.7],
                    [33.5, 34.6],
                    [34.3, 35.0],
                ],
            },
            {
                "id": "ayyubid-1187",
                "side": "muslim",
                "name": "Ayyubid Sultanate",
                "controller": "Saladin and the Ayyubid dynasty",
                "periodLabel": "Checkpoint: 1187",
                "summary": "Saladin's coalition linked Egypt and much of Syria, enabling the recovery of Jerusalem and most inland crusader territory.",
                "positions": [
                    [36.5, 35.8],
                    [36.0, 38.5],
                    [31.0, 38.0],
                    [30.5, 34.5],
                    [32.0, 34.2],
                    [34.0, 34.8],
                    [35.5, 35.2],
                ],
            },
        ],
    },
    {
        "year": 1204,
        "polygons": [
            {
                "id": "latin-empire-1204",
                "side": "christian",
                "name": "Latin Empire",
                "controller": "Latin crusader rulers in Constantinople",
                "periodLabel": "Founded in 1204",
                "summary": "The Fourth Crusade replaced Byzantine rule in Constantinople with a fragile Latin Empire contested by Greek successor states.",
                "positions": [
                    [41.5, 26.5],
                    [42.0, 29.0],
                    [40.5, 30.0],
                    [39.5, 28.0],
                    [40.0, 26.0],
                ],
            },
            {
                "id": "crusader-coast-1204",
                "side": "christian",
                "name": "Levantine Crusader Coast",
                "controller": "Kingdom of Jerusalem and northern Latin states",
                "periodLabel": "Checkpoint: 1204",
                "summary": "Latin rule survived mainly in fortified ports and coastal lordships connected to Mediterranean trade and western support.",
                "positions": [
                    [34.0, 35.2],
                    [33.8, 35.8],
                    [32.6, 35.2],
                    [32.5, 34.7],
                    [33.5, 34.6],
                ],
            },
            {
                "id": "ayyubid-1204",
                "side": "muslim",
                "name": "Ayyubid Domains",
                "controller": "Saladin's Ayyubid successors",
                "periodLabel": "Checkpoint: 1204",
                "summary": "Ayyubid family rulers governed Egypt and much of Syria, balancing rivalry among themselves with pressure on the coastal states.",
                "positions": [
                    [36.0, 35.5],
                    [35.5, 38.5],
                    [30.8, 37.5],
                    [30.5, 34.3],
                    [32.2, 34.0],
                    [34.5, 34.8],
                ],
            },
        ],
    },
    {
        "year": 1291,
        "polygons": [
            {
                "id": "byz-remnant-1291",
                "side": "byzantine",
                "name": "Restored Byzantine Core",
                "controller": "Palaiologan Byzantine Empire",
                "periodLabel": "Checkpoint: 1291",
                "summary": "The Byzantines recovered Constantinople in 1261, but the restored empire held a smaller and more vulnerable territory.",
                "positions": [
                    [41.2, 27.0],
                    [41.5, 29.0],
                    [40.5, 29.5],
                    [40.0, 27.5],
                ],
            },
            {
                "id": "mamluk-1291",
                "side": "muslim",
                "name": "Mamluk Sultanate",
                "controller": "Mamluk rulers of Egypt and Syria",
                "periodLabel": "After the fall of Acre, 1291",
                "summary": "Mamluk campaigns eliminated the remaining mainland crusader strongholds and unified Egypt and Syria under a powerful military sultanate.",
                "positions": [
                    [36.5, 34.5],
                    [36.0, 38.0],
                    [30.5, 37.5],
                    [30.0, 34.0],
                    [32.5, 33.8],
                    [35.0, 34.2],
                ],
            },
        ],
    },
]


TERRITORY_HISTORY: dict[str, dict[str, object]] = {
    "byz": {
        "background": "The Byzantine Empire preserved Roman institutions, Orthodox Christianity, and control of Constantinople and the Aegean even as it lost much of Anatolia to Turkish advances.",
        "history": [
            "After Manzikert (1071), Byzantine authority in Anatolia weakened and local Turkish emirates expanded.",
            "Emperor Alexios I appealed to Pope Urban II for western military aid, helping set the stage for the First Crusade.",
            "Crusader passage through Byzantine territory created cooperation, suspicion, and recurring diplomatic tension.",
        ],
        "significance": "Byzantium remained a major Christian power whose fate shaped how crusaders entered and crossed Asia Minor.",
    },
    "byz-remnant": {
        "background": "The Palaiologan dynasty recovered Constantinople in 1261, but the restored empire was smaller and surrounded by rivals.",
        "history": [
            "Latin rule in Constantinople (1204–1261) fragmented the old Byzantine world into competing Greek and Latin states.",
            "Michael VIII Palaiologos retook the capital, yet Anatolia was increasingly dominated by Turkish beyliks.",
            "By 1291 the empire survived mainly as a regional Aegean power rather than a Near Eastern hegemon.",
        ],
        "significance": "The shrunken Byzantine core shows how crusading violence and civil war permanently reduced eastern Christian imperial power.",
    },
    "seljuk-anatolia": {
        "background": "The Seljuk Sultanate of Rûm emerged after the Battle of Manzikert and became the dominant Turkish power in central and eastern Anatolia.",
        "history": [
            "Seljuk horsemen and ghazi warriors pushed Byzantine frontiers back and established new cities and madrasas in Anatolia.",
            "Sultan Kilij Arslan I fought crusader armies at Dorylaeum (1097) and used mobility and terrain to harass larger forces.",
            "Rûm remained politically important even as it later fragmented, paving the way for Ottoman rise in the same region.",
        ],
        "significance": "Anatolian Seljuk power explains why the First Crusade had to fight its way through Turkey before reaching Syria.",
    },
    "fatimid-levant": {
        "background": "The Fatimid caliphate ruled Egypt and claimed authority over parts of Palestine and Syria from its capital, Cairo.",
        "history": [
            "Fatimid Shi'a rule competed with Sunni Seljuk influence in the Levant during the eleventh century.",
            "Jerusalem changed hands shortly before the crusaders arrived, showing how unstable the region already was.",
            "Fatimid forces would soon confront the crusaders in Palestine after the fall of Antioch.",
        ],
        "significance": "Fatimid weakness and rivalry with Seljuk rulers shaped the political vacuum the First Crusade exploited.",
    },
    "crusader-states": {
        "background": "After Jerusalem fell in 1099, Latin nobles carved out small Christian polities along the Syrian and Palestinian coast and interior.",
        "history": [
            "The Kingdom of Jerusalem, Principality of Antioch, County of Edessa, and County of Tripoli formed the main crusader states.",
            "These states relied on castles, Italian maritime cities, and military orders for defense and revenue.",
            "They remained heavily outnumbered and dependent on pilgrims, trade, and occasional reinforcements from Europe.",
        ],
        "significance": "The crusader states turned a victorious campaign into a fragile colonial Christian presence in the heart of the Islamic world.",
    },
    "crusader": {
        "background": "By the mid-twelfth century the crusader states still held key fortresses but faced stronger, better-organized Muslim neighbors.",
        "history": [
            "Crusader lords controlled fertile valleys, ports, and strategic passes such as the Homs Gap.",
            "The fall of Edessa in 1144 exposed the vulnerability of inland territories.",
            "Military orders like the Templars and Hospitallers became central to frontier defense.",
        ],
        "significance": "This period shows the crusader settlement shifting from expansion to costly defense of existing gains.",
    },
    "crusader-coast": {
        "background": "After major defeats inland, Latin rulers increasingly depended on fortified coastal cities linked to Mediterranean trade.",
        "history": [
            "Saladin's victory at Hattin (1187) destroyed the kingdom's field army and led to the loss of Jerusalem.",
            "Tyre, Acre, and other ports became lifelines for refugees, supplies, and European aid.",
            "Third Crusade leaders Richard I and Philip II operated mainly from these coastal bases.",
        ],
        "significance": "Coastal survival kept crusader politics alive even when inland control collapsed.",
    },
    "muslim-inland": {
        "background": "Syria and Mesopotamia were divided among competing Turkish, Arab, and Kurdish rulers who rarely acted in full unity.",
        "history": [
            "Cities such as Damascus, Aleppo, and Mosul were prized for trade, tax revenue, and prestige.",
            "Rival emirs sometimes allied with crusaders against neighbors, limiting coordinated resistance.",
            "The crusaders exploited these divisions during the First Crusade's rapid advance.",
        ],
        "significance": "Muslim political fragmentation was as important as crusader zeal in explaining early Latin success.",
    },
    "zengid": {
        "background": "Imad ad-Din Zengi and his successors built a powerful state centered on Mosul and Aleppo in the twelfth century.",
        "history": [
            "Zengi captured Edessa in 1144, the first crusader state to fall, shocking western Christendom.",
            "His son Nur ad-Din expanded control in Syria and promoted jihad ideology and Sunni unity.",
            "Zengid power set the stage for Saladin's later unification of Egypt and Syria.",
        ],
        "significance": "The Zengid revival demonstrated that Muslim rulers could reverse crusader gains through sustained state-building.",
    },
    "ayyubid": {
        "background": "Saladin founded the Ayyubid dynasty after taking Egypt and uniting much of the Near East under his leadership.",
        "history": [
            "At Hattin in 1187 Saladin destroyed the crusader field force and recovered Jerusalem.",
            "Ayyubid armies combined Egyptian wealth with Syrian manpower and skilled cavalry.",
            "Crusader coastal enclaves survived only through truces, trade, and occasional European crusades.",
        ],
        "significance": "Ayyubid success rebalanced the region and made Jerusalem a focal point of negotiation as well as war.",
    },
    "latin-empire": {
        "background": "The Fourth Crusade never reached Egypt; instead, crusaders besieged and conquered Orthodox Constantinople in 1204.",
        "history": [
            "Crusader nobles divided the Byzantine Empire into a Latin Empire and several feudal territories.",
            "Greek successor states at Nicaea, Epirus, and Trebizond continued to resist Latin rule.",
            "The sack weakened Byzantium economically and spiritually while failing to strengthen the Levantine crusade.",
        ],
        "significance": "The Latin Empire symbolizes how crusading could destroy fellow Christians and divert resources from the Holy Land.",
    },
    "ayyubid-1204": {
        "background": "While Latins ruled Constantinople, Ayyubid princes competed among themselves but still dominated the Levantine interior.",
        "history": [
            "Ayyubid family branches governed Cairo, Damascus, and other major centers.",
            "They tolerated limited crusader coastal presence when trade and truce payments were useful.",
            "Internal rivalry sometimes opened space for crusader raids or Mongol pressure.",
        ],
        "significance": "Late Ayyubid politics explain why crusader ports endured for decades after Jerusalem was lost.",
    },
    "mamluk": {
        "background": "The Mamluk sultanate was ruled by elite slave-soldiers who seized power in Egypt and built a formidable military state.",
        "history": [
            "Mamluk forces defeated the Mongols at Ain Jalut (1260), protecting Syria and Egypt.",
            "Sultan al-Ashraf Khalil assembled a massive siege train to destroy Acre in 1291.",
            "Remaining coastal castles fell soon after, ending organized crusader rule on the mainland.",
        ],
        "significance": "Mamluk victory closed the era of crusader states and reshaped power in the eastern Mediterranean.",
    },
}


def _territory_history_key(territory_id: str) -> str:
    if territory_id.startswith("byz-remnant"):
        return "byz-remnant"
    if territory_id.startswith("byz"):
        return "byz"
    if territory_id.startswith("seljuk-anatolia"):
        return "seljuk-anatolia"
    if territory_id.startswith("fatimid-levant"):
        return "fatimid-levant"
    if territory_id.startswith("crusader-states"):
        return "crusader-states"
    if territory_id.startswith("crusader-coast"):
        return "crusader-coast"
    if territory_id.startswith("crusader"):
        return "crusader"
    if territory_id.startswith("muslim-inland"):
        return "muslim-inland"
    if territory_id.startswith("zengid"):
        return "zengid"
    if territory_id.startswith("ayyubid-1204"):
        return "ayyubid-1204"
    if territory_id.startswith("ayyubid"):
        return "ayyubid"
    if territory_id.startswith("latin-empire"):
        return "latin-empire"
    if territory_id.startswith("mamluk"):
        return "mamluk"
    return territory_id


def _smooth_closed_boundary(
    positions: list[list[float]], passes: int = 2
) -> list[list[float]]:
    """Add rounded intermediate vertices without claiming survey-level borders."""
    smoothed = positions
    for _ in range(passes):
        refined: list[list[float]] = []
        for index, current in enumerate(smoothed):
            following = smoothed[(index + 1) % len(smoothed)]
            refined.append(
                [
                    current[0] * 0.75 + following[0] * 0.25,
                    current[1] * 0.75 + following[1] * 0.25,
                ]
            )
            refined.append(
                [
                    current[0] * 0.25 + following[0] * 0.75,
                    current[1] * 0.25 + following[1] * 0.75,
                ]
            )
        smoothed = refined
    return smoothed


for checkpoint in TERRITORY_CHECKPOINTS:
    for territory in checkpoint["polygons"]:
        territory["positions"] = _smooth_closed_boundary(territory["positions"])
        history_key = _territory_history_key(territory["id"])
        history = TERRITORY_HISTORY[history_key]
        territory["background"] = history["background"]
        territory["history"] = history["history"]
        territory["significance"] = history["significance"]
