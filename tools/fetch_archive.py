import gdown, os
F=[("1A_H77pXaI2f33Asknujd2_45g1yA0o0X","Creative Editing & Highlighted Works/test hoodieguy.mp4"),
("1-3ZxTekZs5uABvsPMDoqlREbZ8C3xa8R","Creative Editing & Highlighted Works/Spotify Pro Ad Visual.mp4"),
("1TdTlJfU10D9y8D4kP822MiqAaQjqFwPw","Creative Editing & Highlighted Works/Article 19 - End Film.mp4"),
("1Uqnf6Qgq1FCA5Ws9aP61H46QS4RPS40p","Creative Editing & Highlighted Works/4 Mixed Media Animation Utsav.mp4"),
("1OLNerYzjPFcd6kX6NIUcmUwDfsAypCov","Creative Editing & Highlighted Works/sdp effect x bp2.mp4"),
("1Cs3gNsNS2TXxzCxlilNszc72HupyW91p","Promos for Social Media/Travel Reel - Maadi Project.mp4"),
("1xp-sYFylxf5eyEb5CNdcf0XT3ANkwmIk","Promos for Social Media/5 7 days to go Promo.mp4"),
("1DqwvlhB4s6XJN6nXn78DHLY7ySYedUzH","Recaps and Highlight Reels/Article 19 Day 1 Recap 3.mp4"),
("1U7AG1RH5nEPbUGefCT_4CuJ60n5E3Vee","Recaps and Highlight Reels/1 Day 4 Recap - Utsav.mp4"),
("1622AqeAU4nnqsInrtVR9VdSJWW5X8y0g","Creative Editing & Highlighted Works/0 Rat Race - Short Film.mov")]
for i,p in F:
    o=os.path.join("source-media/archive",p); os.makedirs(os.path.dirname(o),exist_ok=True)
    if os.path.exists(o): continue
    try: gdown.download(id=i,output=o,quiet=True); print("ok",p,os.path.getsize(o),flush=True)
    except Exception as e: print("FAIL",p,str(e)[:300],flush=True)
