/* Every question, one per line:
   type|position|what he does|BEST MOVE|other|other|other|why|animation|result|why other 1 is worse|other 2|other 3
   A reason that starts with + means that move is good, just not the best.
   Types: S striking, D defense, T takedowns, G ground (MMA), O you against the opposite stance,
   B boxing, K kickboxing, M Muay Thai, J jiu-jitsu, W wrestling. Those sports borrow MMA questions that fit their rules. */
const RAW=`S|dipL|He dips to your left|Left head kick|Right head kick|Straight right|Left hook to the body|His head is moving into your left leg, so he ducks straight into the kick. A right kick would chase him.|KLH|KNOCKOUT!|It chases his head, which is moving away from it.|It goes where his head used to be.|+It lands, but his head is the bigger prize down there.
S|dipR|He dips to your right|Right head kick|Left head kick|Left hook|Jab|His head is dropping toward your right leg, so kick from that side. A left hook chases him the same way.|KRH|KNOCKOUT!|It chases his head, which is moving away from it.|It chases him the same way he’s moving.|It hits the empty spot his head just left.
S|shell|His guard is high and tight|Left hook to the body|Left hook to the head|Right head kick|Jab, cross|Both hands are up at his head, so his ribs are open. Your left hook lands on his liver side.|PLB|BODY SHOT KO!|It lands on his glove.|His forearm eats the whole kick.|+It keeps him covering, but nothing gets through.
S|low|His hands are low, chin is up|Straight right|Right uppercut|Left hook to the body|Spinning back fist|Nothing is between you and his chin. The straight punch is the shortest path, so take it before he resets.|PRH|KNOCKOUT!|It takes the long way up, so he sees it.|+It lands, but his chin was right there.|Far too slow for an opening this short.
S|lean|He leans back from your punches|Right low kick|Straight right|Left hook|Left head kick|His head is out of range but his front leg stays behind. He can’t lift it to check while leaning back.|KRG|LEG KICK TKO!|His head is already out of reach.|You fall short and lean in after him.|+It can clip him, but he’s leaning away from it.
S|duck|He bends down with his head low|Uppercut|Straight right|Left hook to the body|Jab|Straight shots go over him. An uppercut comes from below, where he can’t see it.|PRU|KNOCKOUT!|It sails over his back.|His elbows and knees are in the way.|It hits the top of his head and hurts your hand.
S|dropR|His right hand drops off his chin|Left hook|Right hook|Right head kick|Right body kick|His right hand guards the side your left hook hits. When it drops, that side of his jaw is open.|PLH|KNOCKOUT!|It comes from the side he still has covered.|His left hand is still home on that side.|+It can score, but it ignores the open chin.
S|dropL|His left hand drops off his chin|Straight right|Left hook|Left head kick|Left body kick|His left hand is what blocks your right. With it down, your power hand has a clear lane.|PRH|KNOCKOUT!|His right hand is still home on that side.|His right arm blocks it.|It hits his elbow. The opening is up top.
S|dropL|He keeps his left hand low all round|Right head kick|Left head kick|Left hook|Left uppercut|Nothing covers the left side of his head, and that’s exactly where your right kick lands.|KRH|KNOCKOUT!|His right hand is up on that side.|His right hand is up on that side.|It lands on his right glove.
S|heavy|All his weight is on his front leg|Right low kick|Left body kick|Low kick his back leg|Right uppercut|A loaded leg can’t lift to check. The kick takes the full weight out from under him.|KRG|LEG KICK TKO!|+It can score, but his arms are free to block it.|It’s too far away and nothing is pinning it.|His chin isn’t over his feet, so it misses.
S|south|He’s a southpaw with his belly open|Right body kick|Left body kick|Left head kick|Low kick his back leg|With opposite stances, his open side faces your right leg. The body kick goes straight in.|KRB|BODY KICK KO!|It hits his back and his front arm.|His front arm is right in the way.|It has to pass his front leg to get there.
S|south|He’s a southpaw. Where does your front foot go?|Outside his front foot|Inside his front foot|In line with his front foot|In line with his back foot|Outside foot position lines your right hand up with his chin and moves you away from his left.|PRH|KNOCKOUT!|You end up in line with his left hand.|Both of you can hit, and he has a clear left.|You’re deep between his feet, lined up with his power hand.
S|flare|His elbows flare out wide|Front kick up the middle|Left hook to the head|Right head kick|Overhand right|Wide elbows leave a straight lane to his stomach. A straight kick goes right between them. Anything round hits his gloves.|F|BODY KICK KO!|It wraps into his forearm.|It smacks his glove.|It lands on his arm and leaves you open.
S|square|He stands square, chest facing you|Front kick to the body|Left hook to the head|Right head kick|Low kick his back leg|Square feet give you a big target and him bad balance. Push straight through the middle.|F|KNOCKED DOWN!|His gloves are still there for round punches.|+It can work, but his guard is up for it.|It’s too far to reach with power.
S|far|He backs straight up in a line|Jab, cross, stepping in|Left hook, stepping in|Uppercut, stepping in|Right hook, stepping in|Straight punches cover distance. If he only goes backward, your second punch catches up to him. Hooks and uppercuts fall short.|PRH|KNOCKOUT!|It falls short while he backs up.|You have to be close for that one.|It swings behind him and turns you around.
S|circR|He keeps circling to your right|Right body kick|Left body kick|Left hook|Left head kick|He’s walking into your right leg. Hit him with the side he’s moving toward.|KRB|BODY KICK KO!|He’s moving away from that leg.|It chases him the whole way.|He’s circling away from it.
S|circL|He keeps circling to your left|Left hook|Right hook|Right head kick|Right body kick|He’s walking into your left hand. A right hook would have to chase him.|PLH|KNOCKOUT!|It chases him the whole way.|He’s circling away from it.|He’s circling away from it.
S|ribs|You hurt his body and his hands drop to his ribs|Right head kick|Right body kick|Left hook to the body|Front kick to the body|He’s protecting his ribs, so his head has no guard. Go upstairs.|KRH|KNOCKOUT!|His arms are already covering his ribs.|His elbows are waiting there now.|+It pushes him back, but his arms take most of it.
S|cageShell|He’s hurt and shelled up on the cage|Mix body and head shots|Stay on his head|Stay on his body|Load up one big right|He can’t cover everything. When his elbows drop go high, when his hands rise go low.|PLB|TKO!|He knows it’s coming and keeps his gloves there.|He drops his elbows and waits it out.|He sees it, and a miss lets him off the cage.
S|cage|He slides along the cage to your left|Left hook|Right hook|Right head kick|Right body kick|The hook meets him on the way out and keeps him trapped.|PLH|KNOCKOUT!|It pushes him the way he wants to go.|He’s moving away from it.|He’s moving away from it.
S|parry|He reaches out to swat your jab|Fake the jab, left hook|Fake the right, jab|Double jab|Harder, faster jab|His hand leaves his face to chase the jab. Show him the jab, then go around that hand.|PLH|KNOCKOUT!|His hand is still reaching when your jab comes.|+The second one may land, but that hand is still there.|He’s already swatting there, so speed won’t fix it.
S|lean|He jumps back at every fake|Fake, then low kick|Fake, then left hook|Fake, then uppercut|Fake, then jab|You know where he’ll be. His head leaves first and his front leg leaves last.|KRG|LEG KICK TKO!|His head is gone before it gets there.|He’s too far for an uppercut.|His head leaves before the jab lands.
S|roll|His chin is tucked behind his front shoulder|Right hand to the body|Right hand to the chin|Overhand right|Right head kick|The shoulder protects his chin, not his stomach. Go under it.|PRB|BODY SHOT KO!|The shoulder rolls it away.|It slides off the shoulder.|His shoulder and glove cover that side.
S|cross2|He crosses his feet while moving|Jab, cross right now|Fake and see what he does|Circle for a better angle|Wait, then counter|With crossed feet he can’t punch hard, move fast or take a shot well. It only lasts a second.|PRH|KNOCKED DOWN!|By then his feet are back under him.|The chance is gone before you finish.|He only counters well once his feet are set.
S|check|He lifts his front leg to check your kick|Straight right|Low kick again, harder|Body kick into his knee|Step back and reset|He’s on one foot and stuck in place. Punch him before that leg comes down.|PRH|KNOCKOUT!|His shin is up and ready for it.|You’re kicking hard bone.|You gave away a free punch.
S|away|He turns his face away when you punch|Keep going: jab, cross|Spin for a back fist|One big overhand|Step back and reset|He can’t block what he isn’t looking at. Stay on him with clean, straight shots.|PRH|TKO!|Slow, and you stop looking at him too.|+It can land, but it leaves you off balance if it misses.|You let him recover for free.
S|dropL|His jab comes back low and lazy|Right hand over the top|Left hook|Left head kick|Left uppercut|The jab hand returns low, so his chin is open the whole way back. Throw as it returns.|PRH|KNOCKOUT!|His right glove is still up there.|His right hand covers that side.|That side is still guarded.
S|tired|He’s breathing hard, mouth open|Work his body|Hunt for one big head shot|Keep him at jab range|Slow down and save energy|A tired body can’t take body shots. They drain what he has left and bring his hands down.|PLB|BODY SHOT KO!|He can still slip one punch, and his body is failing.|Jabs alone let him breathe.|You’re giving him the rest he needs.
S|st|He stands still after his punches|Right hand as he finishes|Wait a beat, then right hand|Step back, then jab|Cover up, then circle|The moment his last punch ends, he’s in range and not moving. That’s your turn.|PRH|KNOCKOUT!|By then he’s moving or punching again.|+You touch him, but the big shot was there.|You let the opening close.
S|duck|He leans forward, hands on his temples|Knee up the middle|Straight right|Jab, cross|Low kick his back leg|His head is over his front foot and his guard is open underneath. The knee meets him coming in.|N|KNOCKOUT!|You hit the top of his head.|Straight punches land on his gloves and forehead.|His front leg is in the way.
D|hook|He swings a wide right hand|Straight right|Right hook of your own|Slip to your left|Right body kick|Straight beats round. His punch takes the long way, so yours gets there first. Slipping left puts you into his punch.|PRH|KNOCKOUT!|Both of you swing wide, and he started first.|You lean right into his fist.|His punch lands before your kick does.
D|hookL|He throws a left hook|Right glove up, left hook|Left glove up, right hook|Right elbow down, left hook|Slip right, right hook|His left hook hits the right side of your head. Glue your right glove there and fire back as he finishes.|PLH|KNOCKOUT!|The hook hits the side you left open.|Your elbow is down while the punch is up top.|You move into it.
D|jab|He jabs. Stay away from his right hand|Slip right, right hand|Slip left, left hook|Lean back, right hand|Duck, left uppercut|Slipping outside his jab moves you away from his power hand and loads yours.|dR PRH|KNOCKOUT!|That puts you in front of his right hand.|You’re too far away to land it.|You lower your head toward his right uppercut.
D|jab|He jabs from too far out|Parry, then jab back|Slip, then left hook|Duck, then uppercut|Block, then body hook|A small tap sends his jab past you. Your jab goes right back down the same lane. The other counters can’t reach from here.|PLH|KNOCKED DOWN!|You can’t reach him from here.|Uppercuts don’t reach that far.|There’s nothing to block at that range, and you’re short.
D|cross|He throws a straight right|Slip left, left hook to the body|Slip right, right hook to the body|Lean back, then jab|Duck, then right uppercut|Slipping outside his right puts you beside his open liver, with your left hand already loaded.|dL PLB|BODY SHOT KO!|You move into the path of his left hook.|+You’re safe, but the jab falls short.|You duck toward the punch he throws next.
D|cross|He throws a right hand and you have no room|Shoulder roll, right hand|Lean back, right hand|Slip right, left hook|Step back, jab|Your raised left shoulder takes the punch. Turning into the roll loads your right hand.|PRH|KNOCKOUT!|You’re backed up with no room to lean.|His left hook is waiting on that side.|There’s no room to step back.
D|upper|He throws a right uppercut|Half step back, right hand|Duck under, left hook|Roll under, right hook|Slip forward, uppercut|Uppercuts catch heads that lean or duck. Move back a little, let it miss, then answer.|dB PRH|KNOCKOUT!|You lower your head onto the punch.|Your face crosses right over it.|You run into it at full speed.
D|high|He throws a right high kick|Both arms up on your left|Both arms up on your right|Left glove up, palm out|Left arm down to catch it|A shin goes through one loose hand. Use both forearms, then punch while he’s on one leg.|PRH|KNOCKED DOWN!|The kick lands on the other side.|A shin goes right through one hand.|Your head is open when the kick lands.
D|highL|He throws a left high kick|Step in, right hand|Slide right, left hook|Left arm up, step in|Right arm down to catch it|Up close there’s only thigh, not shin. Keep your right side covered and step inside it.|PRH|KNOCKOUT!|You move into the kick.|The kick is on your other side.|Dropping your arm opens your head.
D|spin|His high kick misses and he spins past|Rush in and take his back|Step back and reset|Wait to counter his next kick|Kick at his front leg|For a second he can’t see you. Lock your hands around his waist before he turns back.|T|TAKEDOWN!|You wasted a free chance at his back.|He gets to turn around and fight.|+It can work, but his back was wide open.
D|kick|He kicks your body with his right|Catch it, trip his other leg|Catch it, step backward|Catch it, hold on and wait|Catch it with your right hand|Trap the leg against your side. He’s on one foot now, so sweep the leg he’s standing on.|C|TAKEDOWN!|You let him put the foot down safely.|He punches you or pulls the leg out.|You reach across and leave your face open.
D|kickL|He kicks your body with his left|Right elbow down, right hand|Right arm up, left hook|Left hand catches, then trip|Slide right, then jab|His left kick goes for your liver. Pin your right elbow to your ribs, then punch as his leg drops.|PRH|KNOCKOUT!|Your liver is wide open under that arm.|You reach across and leave your face open.|You step into the kick.
D|lowk|He low kicks your front leg|Lift your shin, knee turned out|Lift your shin, knee turned in|Plant that leg and brace|Catch it with your left hand|Turn your shin out so he hits hard bone instead of thigh. It hurts him more than you.|K|CHECKED!|His shin hits soft muscle.|Your leg takes all of the damage.|Your face is open when you reach down.
D|lowk|He low kicks with his hands down|Straight right as he kicks|Straight right after he lands|Low kick him back after|Catch it with your left hand|He’s on one leg with no guard. Your straight right lands while his kick is still moving.|PRH|KNOCKED DOWN!|+He’s back on two feet, but it can still land.|+Fair trade, but you ate his first.|You bend down with your chin out.
D|teep|He front kicks at your stomach|Knock it aside, step in|Check it with your shin|Cover your ribs, walk in|Block it with both gloves|Push the foot across and he turns sideways, off balance, with you already inside.|PRH|KNOCKOUT!|His foot comes over your leg and into your belly.|You walk into the hardest part.|+You’re safe, but he keeps his distance.
D|spin|He spins for a back fist|Hands high, step in close|Hands high, stay at arm’s length|Hands low, step in close|Jab into his spin|A spinning fist needs space. Get chest to back with him and it has nothing to hit.|T|TAKEDOWN!|That’s exactly where the fist lands.|The fist hits your open head.|You’re inside its range with your hand out.
D|spin|He spins for a back kick|Step to the side, left hook|Step straight back, jab|Duck under, double-leg|Cover up and take it|It’s a straight-line kick. Leave the line and he lands facing the wrong way. Ducking puts your face in front of his heel.|dL PLH|KNOCKOUT!|The kick is made for someone moving straight back.|Your face drops to where his heel is.|A clean back kick goes through your arms.
D|knee|He comes flying in with a knee|Step to the side, left hook|Duck under, double-leg|Straight right up the middle|Step back, uppercut|He can’t steer in the air. Get off the line and hit him as he lands.|dL PLH|KNOCKOUT!|You put your head on his knee.|His knee gets there first.|He’s faster coming forward than you are going back.
D|elbow|He steps in with a right elbow|Glove tight to your head, left hook|Slip left, left hook|Duck in, body lock|Parry it, then jab|A tight glove takes the elbow. He’s now right in range for your left hook.|PLH|KNOCKOUT!|You move your head into the elbow.|Your head goes right where the elbow is.|Elbows are too close and fast to parry.
D|hook|You see his wide right coming early. Take him down|Duck under, double-leg|Slip left, double-leg|Lean back, double-leg|Stand tall, body lock|His arm swings over you and his hips are wide open. Change levels and drive.|dD T|TAKEDOWN!|You slip into the punch.|You’re too far to reach his legs.|The punch lands while you stand there.
D|rush|He rushes in swinging both hands|Step to the side, left hook|Step straight back, jab|Stand your ground, trade hooks|Lean back, uppercut|He’s only dangerous in a straight line. Turn off it and he runs past your hook.|dL PLH|KNOCKOUT!|He keeps coming until you hit the cage.|He’s throwing more than you are.|You’re leaning back with your chin up.
D|rushFar|He runs straight at you from far|Front kick to stop him|Right hook as he arrives|Backpedal and jab|Duck and let him come|He’s adding his own speed to your kick. A long, straight weapon hits him first.|F|STOPPED COLD!|+You can catch him, but you trade shots to do it.|He’s faster going forward than you are going back.|He runs you over while you’re low.
D|bodyL|He hooks low at your right side|Right elbow tight, left hook|Left elbow tight, right hook|Reach down to parry, left hook|Slide right, then jab|That’s your liver. Your elbow covers it without your hands leaving your face, and his chin is open.|PLH|KNOCKOUT!|Your elbow is on the wrong side.|Your right hand leaves your chin.|You move into it.
D|jab|He steps in hard behind his jab|Right low kick as he steps|Right low kick once he’s back|Low kick his back leg|Left head kick|As he steps, all his weight lands on that front leg. Kick it right then.|KRG|LEG KICK TKO!|+It scores, but his weight is off the leg.|It’s too far away behind his front leg.|His punch lands while you’re on one leg.
D|hold|He catches your kick and holds your leg|Push his face, stomp your leg down|Grab his neck, lean back|Pull your leg straight back|Hop backward until he lets go|Make space with a stiff arm, stay tall, and drive that foot to the floor before he trips you.|E|LEG FREE!|Leaning back makes it easy to dump you.|He holds tighter and you lose balance.|One push and you fall.
D|southL|The southpaw throws his left hand|Slip right, right hand|Slip left, left hook|Lean back, then jab|Duck, left uppercut|Slipping outside his left takes you away from his other hand, with your right loaded.|dR PRH|KNOCKOUT!|That side has his front hook on it.|+You’re safe, but the jab falls short.|You lower your head into his line.
D|rush|You’re hurt and he’s rushing in|Clinch and hold on|Swing back to slow him down|Shoot from far away|Cover up and stand still|You need time to clear your head. Tie up his arms so he can’t land the finish.|H|YOU SURVIVED!|Trading while hurt is how you get finished.|Slow shots from far away get stuffed.|A still target gets hit until it’s over.
D|st|Your back is on the cage, he steps in|Hands up, circle off|Hands up, wait him out|Push off and swing big|Pull guard|You can’t back up, so move sideways. Every second you stay there is his.|E|ESCAPED!|He picks you apart on the cage.|You swing wild with nowhere to go.|You give up the top spot for free.
D|jab|He jabs with his head on the center line|Slip a little, jab with him|Stand still, jab with him|Lean back, jab with him|Slip a little, wait, then jab|Move your head slightly off center and jab with him. His jab misses, yours lands. Leaning back leaves your jab short.|dR PLH|KNOCKED DOWN!|You both land, so you gained nothing.|Your jab ends before his chin.|+You’re safe, but his chin is gone by then.
D|kick|You have his leg. His hands drop for balance|Straight right while he hops|Let go, then right hand|Hold on until he falls|Step back, then jab|He can’t move or guard well on one foot. Punch right away, before he gets free.|PRH|KNOCKOUT!|You gave the leg back for nothing.|He punches or pulls free.|You let a trapped man go.
T|shoot|He shoots for your legs|Sprawl|Bend over, hug his back|Feet wide, stand tall|Step back and jab|Throw your hips back and down on top of him. Your legs leave his reach and he’s stuck under you.|S|STUFFED!|He grabs your legs while you bend.|You’re easy to lift and dump.|He’s still coming, right through your jab.
T|cage|He’s flat on the cage, standing tall|Double-leg takedown|Jab, cross|Left head kick|Snap him down|High hands, feet close together, and no room to back up. His hips are yours.|T|TAKEDOWN!|+It keeps him there, but his hands are already up.|His guard is up for it.|He’s standing too tall to pull down.
T|shoot|He shoots with his neck sticking out|Guillotine choke|Rear naked choke|Triangle choke|Armbar|His neck is right under your arm. Wrap it before he gets his head to the side. A rear naked choke only works from behind.|X|HE TAPS!|You need to be behind him for that.|You need to be on your back for that.|His arms aren’t straight or trapped.
T|single|He has hold of your front leg|Push his head down, pull free|Pull his head in, hop back|Push his shoulders, stand tall|Hug his back, lean on him|His head keeps the hold tight. Push it down and away, then rip your leg out.|S|LEG FREE!|Now his head and hands are right on you.|His head stays tight against your leg.|Your weight helps him pick you up.
T|shoot|He’s on your hips against the cage|Feet wide, arms under his|Feet together, arms under his|Feet wide, arms over his back|Feet wide, hold the fence|A wide base stops the lift, and underhooks pull him up off your legs. Grabbing the fence is a foul.|S|STUFFED!|He can grab both legs at once.|He keeps your hips and lifts.|That’s a foul, and it costs you.
T|hug|He locks his hands around your waist|Hips back, push his head|Hips in, push his head|Hips back, hug his neck|Hips in, pull his arms|He needs your hips close to lift you. Take them away and break his posture.|E|BROKE FREE!|Your hips are where he wants them.|+Your hips are safe, but his grip stays tight.|He gets both and lifts you.
T|shell|He covers high whenever you jab|Fake the jab, double-leg|Fake the jab, right hand|Fake a shot, jab|Double-leg with no fake|The fake brings both hands up. His hips are unguarded when you change levels.|T|TAKEDOWN!|+It lands on his glove, but it keeps him guessing.|You’re too far to reach after that.|He sees it and sprawls.
T|far|You want a takedown but he’s far away|Punch in, then shoot|Fake once, shoot from here|Shoot from here, but faster|Wait for him to shoot|From far away he sees the shot and sprawls. Punches make him cover and bring you close.|T|TAKEDOWN!|He still has time to sprawl.|He has all day to see it.|He may never shoot.
T|heavy|His front leg is way out in front|Single-leg on the front leg|Single-leg on the back leg|Double-leg on both legs|Snap him down|It’s the closest thing to you. Grab it, stand up with it, and finish. His legs are too far apart to grab both.|T|TAKEDOWN!|You pass right by the leg he’s giving you.|Your arms can’t reach around both.|+It can work, but the leg is already there.
T|armsUp|In the clinch, his arms are too high|Body lock and trip|Headlock and throw|Overhook both his arms|Grab both his wrists|High arms give you both underhooks. Lock your hands around his body and step behind his foot.|T|TAKEDOWN!|You give up the underhooks to get his head.|You put your arms on the outside, where he wins.|You let go of an open body.
T|duck|You have his head bent down in the clinch|Pull down and knee|Lift his chin and jab|Push him off, then kick|Drop to his waist and lift|Control his head and he can’t posture up. Pull him down as your knee comes up.|N|KNOCKOUT!|He straightens up and you’re close.|+You land something, but let a big chance go.|You let go of his head.
T|hug|He’s pushing into you hard|Turn your hips and throw|Push back harder|Step straight back|Stand tall and squeeze|Use his push. Turn your hips in and he falls over you the way he was already going.|T|HIP THROW!|He’s stronger going that way.|He follows and stays on you.|He walks you backward.
T|spin|He turns his back to get away|Lock his waist, drag him down|Grab his shoulders, pull|Push him at the cage|Kick his leg as he leaves|From behind he can’t hit you. Lock your hands low and take him to the mat.|T|TAKEDOWN!|High grips slide right off.|He turns around and faces you.|You score a kick but lose his back.
T|spin|You’re behind him with hands locked|Step behind his foot, sit back|Pull him straight back|Push him forward|Squeeze and lean on him|Block his foot so he can’t step, then drop your weight. No big lift needed.|T|MAT RETURN!|He drops his weight and you fall under him.|He just walks away from you.|You get tired and he works on your hands.
T|shoot|He shoots from way too far|Sprawl, spin to his back|Sprawl, stay in front|Pull guard|Step back, jab|He’s stretched out and slow. Flatten him first, then go around to the side with no arms.|S|BACK TAKEN!|+You stopped it, but he can get up from there.|You gave up the top spot.|He’s too low to jab.
T|duck|He leans on you with his head forward|Snap his head down|Push his chest back|Put your head on his|Lift his arms and squeeze|His weight is already going forward. A sharp pull on his head puts him on his hands.|S|SNAPPED DOWN!|You push his head up where he wants it.|You carry his weight for him.|He gets underhooks.
T|hug|He digs an underhook on you|Clamp an overhook on it|Pull that arm out|Grab his neck with that arm|Lift that elbow, step in|That underhook is his path to your back. A tight overhook, called a whizzer, stops it.|H|SHUT DOWN!|He turns the corner on you.|He’s behind you a second later.|That’s his path to your back.
T|square|He spreads his feet to stop your double-leg|Switch to a single-leg|Drive harder on the double|Pull him toward you|Let go, shoot again|Wide feet stop the double but leave one leg alone out there. Take that one.|T|TAKEDOWN!|His wide feet are built to stop that.|You pull him on top of you.|+You can restart, but he had nothing left to stop a single.
T|thai|He grabs behind your head with both hands|Stand tall, hands inside|Bend low, hands inside|Stand tall, pull back|Bend low, hug his waist|Bending puts your face on his knee. Good posture and inside hands kill the grip.|E|BROKE FREE!|Your face is right above his knee.|You pull against both his arms.|You put your face on his knee.
T|knee|He knees your body in the clinch|Catch the knee, drive forward|Catch the knee, step back|Knee him at the same time|Push his chest and let go|A knee means he’s on one leg. Scoop it and drive him over.|C|TAKEDOWN!|He puts the foot down and stays up.|+You trade, but he started first.|You let him kick off freely.
G|mCover|You’re in mount. He covers his face|Punch around his guard|Punch straight through it|Move to side control|Sit back and wait|Straight shots hit gloves. Hooks and elbows come around the sides, and he has to open up.|PRH|TKO!|Your fists hit his gloves.|+You keep the top, but you were winning in mount.|He gets time to escape.
G|mPush|You’re in mount. He pushes with straight arms|Armbar|Americana|Kimura|Rear naked choke|A straight arm away from his body is a gift. Swing your leg over his head and take it. Americanas and Kimuras need a bent arm.|X|HE TAPS!|His arm needs to be bent for that.|His arm needs to be bent for that.|He’s facing you, so there’s no back to take.
G|mTurn|You’re in mount. He rolls to his stomach|Hooks in, choke from behind|Armbar|Americana|Turn him back over|He gave you his back. Get your heels inside his thighs, then go for the neck.|X|HE TAPS!|His arms are under him.|His arms are under him.|You give up his back for a worse spot.
G|mBuck|You’re in mount. He bucks his hips|Hands wide, hips low|Hands on his chest, hips high|Hands on his chest, sit up|Feet crossed, squeeze|Low weight and wide hands give you a base. When his hips drop, go back to work.|H|STILL ON TOP!|High hips let him bump you off.|You tip right over.|He bucks you forward with nothing to post on.
G|turtle|He’s curled up on hands and knees|Hooks in, take his back|Go to the front, headlock|Hug his waist, stay beside him|Stand up, pull his leg|Climb on from behind and get a leg inside each thigh before he stands or rolls. Your legs are what keep you on his back.|H|BACK TAKEN!|+It holds him, but his back is wide open.|He stands up or grabs your leg.|You give him room to get up.
G|turtle|You have his back. His chin is tucked|Punch first, then choke|Squeeze over his chin|Cross your feet, then choke|Switch to a guillotine|Punches make him move his chin or hands. Never cross your feet there, or he can attack your ankle.|X|HE TAPS!|It crushes his jaw, and he can hold on.|He can lock up your ankle.|You’re behind him, so it isn’t there.
G|chin|You have his back. His chin is up|Rear naked choke|Guillotine choke|Triangle choke|Americana|The neck is open. Slide your arm under his chin, lock it, and squeeze.|X|HE TAPS!|You need to be in front of him.|Your legs are holding his body, not his neck.|You can’t pin his arm from behind.
G|guard|You’re in his guard. He pulls you down|Sit up tall, hands on his body|Sit up tall, hands on the mat|Stay low, hands on the mat|Stay low, reach for his ankles|Low posture is how you get choked or armbarred. Get tall first, then punch or pass.|E|GUARD OPEN!|He grabs a wrist and attacks it.|He keeps you down and attacks.|Your arm behind you is an easy kimura.
G|guard|You’re in his guard. His legs open up|Knee through, pass|Reach under one leg, pass|Dive over the top|Stay there and punch|An open guard only lasts a second. Cut a knee across his thigh and get past his legs. One arm under his leg is how you get caught in a triangle.|H|GUARD PASSED!|That’s how triangles start.|+It can work, but he can catch you in the air.|+You score, but the way past him closes.
G|mFlat|Side control. His arm is flat by his head|Americana|Kimura|Triangle choke|Rear naked choke|His arm is already bent like an L. Pin the wrist and lift the elbow. A Kimura needs his hand pointing at his feet.|X|HE TAPS!|His hand has to point at his feet for that.|You’re not between his legs the right way.|He’s facing up, not away.
G|mUnder|You’re on top. He starts sitting up|Shoulder into his jaw|Pull his head toward you|Sit up with him|Grab his far arm|That’s a crossface. Where his head goes his body follows, so turn it and flatten him.|H|FLATTENED!|You help him sit up.|You lose the pin and end up even.|+It slows him, but his head is still coming up.
G|bTall|He’s in your guard, sitting up tall|Hip bump sweep|Guillotine choke|Kimura|Triangle choke|With his weight back, sit up into him and knock him over. You end up on top. The others need his head or a hand down.|W|SWEPT!|His neck is too far up.|His hands aren’t on the mat.|Both his arms are on the same side.
G|bLow|He’s in your guard, head low, neck out|Guillotine choke|Hip bump sweep|Rear naked choke|Kimura|Wrap the neck and close your legs so he can’t pull out.|X|HE TAPS!|He’s too low to bump over.|He’s facing you.|His hands are tight around you.
G|bOne|One of his arms is in your guard, one is out|Triangle choke|Guillotine choke|Hip bump sweep|Rear naked choke|One arm in and one out is the triangle. Throw your leg over his neck and lock it.|X|HE TAPS!|His neck isn’t reachable while he postures.|+It can work, but the triangle is already half done.|He’s facing you.
G|bMat|He puts his hand on the mat by you|Kimura|Americana|Guillotine choke|Rear naked choke|A planted hand is easy to grab. Take the wrist, sit up, wrap his arm and turn it.|X|HE TAPS!|His hand isn’t up by his head.|His neck isn’t low enough.|He’s facing you.
G|bArm|He pushes down on you with a straight arm|Armbar|Americana|Guillotine choke|Hip bump sweep|Trap that arm to your chest, turn your hips, and bring a leg over his head.|X|HE TAPS!|His arm is straight, not bent.|His head is too far away.|+It can work, but the arm is right there.
G|bMount|He’s in full mount on top of you|Trap an arm and foot, roll|Trap both arms, roll|Trap nothing, roll faster|Push his chest, arms straight|With an arm and foot trapped on one side, he can’t post. Bridge hard that way.|W|REVERSED!|His hands are up top, not where you’re rolling.|He puts a hand or foot out and stops you.|A straight arm gets armbarred.
G|bStand|He stands over you while you’re down|Upkick, then get up|Turn over, then get up|Get up right away, hands first|Sit up, grab his hands|Your legs keep him away. Kick, make space, then get up while still facing him.|F|UPKICK!|He jumps on your back.|He kicks your open face.|He pulls away and punches.
G|bPunch|He winds up a big punch on top of you|Pull him down close|Push his chest away|Cover up and lie flat|Let go, reach for his fist|Punches need room. Break his posture and hold him tight so he can’t swing.|H|SMOTHERED!|That gives him room to swing.|He hits you as long as he wants.|You miss and he lands.
G|bSide|He’s on top in side control|Frame, hips away, knee in|Frame, hips still, push|Hug him, hips still|Turn away, get to your knees|Your forearms hold him off while your hips move out. Get a knee between you to get guard back.|E|GUARD BACK!|+It holds him off, but you’re still stuck.|You hold him right where he wants to be.|+It can work, but he can take your back.
B|jab|He jabs at your head|Catch it, jab right back|Swat it down and wait|Lean back, lead uppercut|Drop your right to block it|A small catch with your right glove keeps your hands home. Your jab goes down the same lane.|PLH|KNOCKED DOWN!|Your hand is low when his next one comes.|You’re too far away for an uppercut.|Your chin is open the whole time.
B|cross|He throws his right straight down the middle|Slip left, left hook|Slip right, right uppercut|Pull back, then jab|Duck and stay low|You end up outside his right arm with your left side loaded. Slipping right moves you into his hook.|dL PLH|KNOCKOUT!|You slip into his left hand.|+You’re safe, but the jab only touches him.|He’s right above you with his next punch.
B|hook|He loops a wide right hand|Duck under, left hook to the body|Lean back, left hook to the body|Right glove up, left hook|Slip left, then jab|His arm goes over your head and his ribs are open. His right comes at your left side, so slipping left meets it.|dD PLB|BODY SHOT KO!|You’re too far away to reach his body.|His right hand lands on your open left side.|You slip into his punch.
B|hookL|He throws a left hook|Duck under, right hand|Slip right, right hand|Left glove up, right hand|Step right, then jab|His hook comes from your right, so moving right walks into it. Go under it and come up punching.|dD PRH|KNOCKOUT!|You move into his hook.|His hook lands on your open right side.|You step into the hook.
B|bodyL|He hooks low at your right ribs|Right elbow down, left hook up top|Left elbow down, right hook|Lean over it, uppercut|Both gloves down, then jab|Your elbow blocks it while your gloves stay up. His left hand is low, but your left hook gets there first.|PLH|KNOCKOUT!|Your elbow is on the wrong side.|You put your head over his other hand.|Your head is wide open for the next one.
B|upper|He throws a right uppercut|Pull back, straight right|Duck under, left hook|Lean forward and hold|Roll under, body shot|Anything that lowers your head puts it on the punch. Pull back just enough and go straight.|dB PRH|KNOCKOUT!|You lower your head onto the punch.|You put your face right over it.|Your head passes right over the punch.
B|shell|His gloves are high and tight|Left hook to the body|Right hook up top|Straight right up top|Triple jab|Head shots hit gloves. The body is open under his elbows.|PLB|BODY SHOT KO!|It hits his glove.|It hits his gloves.|+It keeps him covering, but nothing gets in.
B|flare|His elbows are out wide|Uppercut between them|Left hook up top|Right hook up top|Overhand right|Hooks land on his forearms. The lane is straight up the middle to his chin.|PRU|KNOCKOUT!|It wraps into his forearm.|It wraps into his forearm.|It lands on his arm.
B|dropL|He drops his left hand|Straight right|Left hook|Left uppercut|Left hook to the body|His left hand guards against your right. When it drops, throw the right.|PRH|KNOCKOUT!|His right hand is still up on that side.|+It can work, but it’s slower and closer.|+It lands, but the chin was open.
B|dropR|He drops his right hand|Left hook|Right hook|Right uppercut|Overhand right|His right hand guards the side your left hook lands on.|PLH|KNOCKOUT!|His left hand is still up on that side.|It takes the long way to a covered side.|+It can get over, but the open side is the other one.
B|lean|He pulls back from your jab|Double jab, then right hand|One jab, but harder|Lead left hook|Lead uppercut|He escapes the first jab. The second one closes the gap, and the right catches him leaning.|PRH|KNOCKOUT!|He’s already leaving when it comes.|He’s too far for a hook.|He’s too far for an uppercut.
B|duck|He dips low in front of you|Right uppercut|Straight right|Double jab|Left hook to the body|Straight punches pass over him. The uppercut meets his chin on the way down.|PRU|KNOCKOUT!|It passes over him.|Both go over him.|His elbows and gloves are down there now.
B|roll|He hides his chin behind his shoulder|Right hand to the body|Straight right to the chin|Overhand right|Right hook up top|His shoulder rolls off anything thrown at his chin. The body stays still.|PRB|BODY SHOT KO!|The shoulder rolls it off.|It slides off the shoulder.|His glove covers that side.
B|cage|He’s stuck on the ropes, standing tall|Go to the body, then the head|Stay on his head|Jab from the outside|Load up one big right|Body shots pull his hands down first. Then his chin opens up.|PLB|TKO!|His hands stay high and nothing gets in.|+You score a little, but he gets to rest.|He sees it and slides out.
B|circR|He circles to your right|Straight right|Left hook|Left uppercut|Left hook to the body|He’s moving into your right hand. The left hook would chase him.|PRH|KNOCKOUT!|It chases him the whole way.|It chases him, and you have to be close.|+It can land, but he’s sliding away from it.
B|south|He’s a southpaw. Which punch has the clear lane?|Straight right|Double jab|Left uppercut|Left hook to the body|Your jab keeps running into his front hand. The right hand goes straight down the inside.|PRH|KNOCKOUT!|His front hand keeps catching it.|His front hand is right there.|+It can reach his liver, but his elbow is close.
B|hug|He grabs you to stop your punches|Tie up his arms, wait for the break|Hit behind his head|Push off with your hands down|Wrestle him to the ropes|Hitting behind the head is a foul, and leaving with low hands gets you caught.|H|CLEAN BREAK!|That’s a foul.|He hits you on the way out.|That isn’t boxing, and it tires you out.
B|tired|He’s tired and his hands sag|Step in behind a jab, work the body|Give him space and wait|One huge hook from far away|Only throw single jabs|Tired fighters need rest. Pressure and body shots don’t let him have it.|PLB|BODY SHOT KO!|He gets his air back.|He sees it coming and rests.|+It scores, but it doesn’t break him.
B|parry|He reaches out to catch your jab|Fake the jab, left hook|Fake the hook, jab|Same jab, faster|Triple jab|His glove leaves his face to meet the jab. Go around it.|PLH|KNOCKOUT!|His hand only leaves when he sees a jab.|His hand is waiting right there.|He catches those all day.
K|high|He throws a right high kick|Both arms up on your left, low kick back|Left glove only, then jab|Both arms up on your right, low kick back|Left arm down to catch it|Two forearms absorb a shin. He’s standing on his left leg, so your right low kick chops it.|KRG|SWEPT OFF HIS FEET!|A shin goes right through one glove.|The kick lands on the other side.|Dropping your arm opens your head.
K|teep|He pushes a front kick at your belly|Sweep it aside, low kick|Block with gloves, then jab|Lean over it, left hook|Lift your shin to check it|Knock the foot across and he turns sideways on one leg. That leg is your target.|KRG|LEG KICK TKO!|+You’re safe, but his balance is fine.|You lean onto his foot.|His foot goes over your shin.
K|check|He lifts his leg every time you low kick|Fake the low kick, right hand|Low kick, but harder|Low kick, but faster|Stop kicking and wait|The fake makes him stand on one leg. He can’t slip a punch like that.|PRH|KNOCKOUT!|You’re kicking hard bone.|You’re kicking hard bone, faster.|You gave away the best chance.
K|shell|He covers up against your punches|End with a right low kick|End with a right head kick|End with one more jab|Back out, hands down|His arms are busy up high and his feet are planted. He can’t check what he doesn’t see.|KRG|LEG KICK TKO!|His forearms are already up there.|+It keeps him covering, but his legs are free.|He hits you on the way out.
K|cage|He’s backed up on the ropes|Left hook to the body, low kick|Jump in with a knee|Spinning back fist|Step back and reset|The body shot freezes him, then the leg is stuck there. Keep your own feet on the floor.|KRG|LEG KICK TKO!|+It can land, but he sees the jump.|It’s slow and he’s covered.|He gets off the ropes.
K|kick|He kicks your body with his right|Block with both arms, right hand back|Left hand down to scoop it|Right glove blocks it, then jab|Lean into it, left hook|Keep both arms tight on your left. He lands on one leg, square, in front of your right hand.|PRH|KNOCKOUT!|You reach low and leave your face open.|The kick is on your other side.|You lean your ribs into it.
M|thai|He locks both hands behind your head|Hands inside his arms, stand tall|Hug his waist, head down|Pull straight back|Push his elbows from outside|Whoever has inside position controls the clinch. Lowering your head brings it to his knee.|E|BROKE FREE!|You put your face on his knee.|You pull against both his arms.|He’s stronger on the inside.
M|knee|He lifts a knee in the clinch|Turn and dump him as it comes up|Lean back from it|Bend down to block it|Knee him at the same time|He’s on one leg. Pull him around that leg and he falls.|C|DUMPED!|You lose your balance with his hands on you.|Your face drops to his knee.|+You trade, but he started first.
M|kick|He kicks your body with his right|Catch it, sweep his other leg|Catch it, let it go|Reach across with your right hand|Step straight back, hands low|Hook the leg under your left arm and kick out the leg he’s standing on.|C|SWEPT!|You let him off for free.|You turn your body and open your face.|It catches you with no guard.
M|teep|He pushes you with a front kick|Scoop it past you, right body kick|Lean over it, elbow|Stand still and take it|Block it with both gloves|Scooping turns his side to you, so your kick lands on open ribs.|KRB|BODY KICK KO!|You lean onto his foot.|You eat it for nothing.|+You’re safe, but he gets his distance.
M|elbow|He throws a right elbow up close|Glove tight to your head, elbow back|Slip left, then jab|Drop your chin and hug him|Lean back, hands low|A tight glove takes the elbow. You’re already in range for your own.|PLH|CUT OPEN!|You move into the elbow.|Your face runs into it.|There’s no space to lean when he’s this close.
M|flare|He’s close and his guard is split|Elbow up the middle|Left hook to the head|Right hook to the head|Right head kick|Round strikes land on his arms. An elbow fits in the gap between them.|PRU|KNOCKOUT!|It lands on his arm.|It lands on his arm.|You’re too close to kick up there.
M|armsUp|His arms are high in the clinch|Knee his open ribs|Elbow his forearms|Let go and jab|Lower your head to his chest|High arms leave the whole body open. Hold him and drive the knee in.|N|BODY SHOT KO!|Bone on bone, and he feels nothing.|You let go of an open body.|He grabs your head and knees you.
M|duck|You pulled his head down|Knee up the middle|Let go, then low kick|Elbow the top of his head|Push him away, then jab|His head is right where your knee comes up. An elbow on his skull hurts you more.|N|KNOCKOUT!|+You score a little, but you had the finish.|His skull is harder than your elbow.|You let a big chance go.
M|square|He stands square and walks forward|Front kick to the belly|Left hook to the head|Left head kick|Low kick his back leg|A front kick stops a man walking straight at you, and square feet can’t brace for it.|F|KNOCKED DOWN!|You step into range of his hands.|+It can land, but he walks right through it.|It’s too far to reach.
M|hug|He holds your waist in the clinch|Push his face away, knee inside|Hug his head and squeeze|Lean forward on him|Lift one foot and wait|You need space for the knee. Making room breaks his grip too.|N|KNOCKOUT!|You give him time to lift you.|You help him close the space.|He tips you right over.
J|grip|He grabs your collar with one hand|Break the grip with both hands|Ignore it and step in|Pull with one hand|Lean away from it|A good grip leads his whole attack. Two hands on one breaks it before he starts.|E|GRIP BROKEN!|He controls you before you start.|One hand can’t beat his grip.|He uses your lean to throw you.
J|bStand|He stands up in your closed guard|Grab both ankles, push your hips|Pull his arms toward you|Let your legs fall flat|Turn onto your stomach|With his ankles held he can’t step back, so your hips knock him over.|W|SWEPT!|He has better balance than you up there.|He opens your legs and passes.|You give him your back.
J|mFlat|Side control. His knees are down flat|Slide your knee over to mount|Stand up and walk around|Lean back toward his hips|Reach for his far foot|Nothing blocks your leg when his knees are down. Keep your chest heavy as you cross.|H|MOUNTED!|+You can pass that way, but you lose the pin.|He gets space to put a knee in.|You take your weight off him.
J|bMount|He’s in mount. He reaches for your neck|Trap that arm and foot, roll that way|Push his chest with both hands|Roll away from the trapped arm|Turn onto your stomach|He can’t post with a trapped arm. Roll the other way and his free hand stops you.|W|REVERSED!|He can armbar a straight arm.|His free arm stops the roll.|You give him your back.
J|bMount|He’s in mount, sitting low on your hips|Elbow to knee, slide out your hip|Reach up and hug his head|Arms straight, push|Legs flat, wait|Your elbow opens space at his knee. Slide your hips out and bring your leg back in.|E|GUARD BACK!|He squeezes down and stays.|A straight arm gets armbarred.|He gets to attack for free.
J|bSide|In side control he leans too far over you|Hug his waist, bridge and roll|Push his shoulder, arms straight|Turn your back to him|Hug his head, lie flat|His weight is already past you. Your bridge just finishes tipping him.|W|REVERSED!|A straight arm gets attacked.|He takes your back.|You hold him right where he wants to be.
J|chin|You have his back. He grabs your choking arm|Choke with your other arm|Pull harder with the same arm|Take out your hooks|Cross your ankles and squeeze|Both his hands are busy with one arm. The other side of his neck is open.|X|HE TAPS!|He has two hands on that one.|You lose his back.|He can attack your ankle.
J|mPush|You’re in mount and his elbows leave his ribs|Walk your knees up to his armpits|Slide back to his hips|Sit up tall and wait|Put your feet flat and stand|High mount takes away his arms and his bridge. Everything is easier to finish from there.|H|HIGH MOUNT!|He gets room to turn.|He bucks you off.|You lift your weight and he escapes.
J|mCover|You’re in mount. His arms are tight on his chest|Open his collar, then choke|Force the armbar|Force the Kimura|Lean back and wait|Tight arms hide his elbows but not his collar. Attack his neck and his arms have to open.|X|HE TAPS!|+It can work, but it takes a lot of strength.|His arm is stuck tight on his chest.|He gets time to escape.
J|shoot|He shoots in on your legs|Sprawl, then control his head|Fall to guard|Hug his back, stand tall|Reach for his belt|Hips down first. Then his head is under you and you choose what’s next.|S|STUFFED!|+You stop the takedown, but give up the top.|He lifts you.|He takes you down first.
J|bStand|He backs away from your guard|Hand behind you, stand up in base|Roll over and stand up|Sit up with both hands forward|Lie back and wait|One hand posts behind you, one guards your face, and you never look away from him.|E|BACK UP!|He jumps on your back.|He pushes you flat.|He comes back and passes.
J|guard|He puts one foot on your hip|Push that knee down, step past|Lean into the foot|Reach under that leg with one arm|Sit back on your heels|Pin the leg and it can’t follow you. One arm under is how triangles start.|H|GUARD PASSED!|He pushes you away.|He throws the leg over your neck.|+You’re safe, but nothing changes.
W|st|He stands tall in front of you|Lower your hips, double-leg|Bend at the waist, double-leg|Reach for his ankles|Jump to a body lock from here|Bending at the waist puts your head down and your power behind you. Lower your hips instead.|T|TWO POINTS!|Your head drops and he snaps you down.|You’re reaching with no power behind it.|He sees it and lowers his hips.
W|tie|He hangs one hand on your neck|Drag that arm, go behind|Push his chest away|Pull back with straight legs|Grab his head and squeeze|The arm on your neck is a handle. Pull it across and his side opens up.|T|BEHIND HIM!|+It breaks the tie, but you’re back to zero.|He snaps you forward.|You’re both stuck and he’s stronger there.
W|single|He lifts your leg off the mat|Push his head, foot between his knees|Lean over his back|Hop backward|Reach down for his ankle|Your foot between his knees stops him from finishing. Then work his head away.|S|DEFENDED!|Your weight helps him hold on.|One lift and you fall.|He runs you over while you bend.
W|turtle|He’s down on hands and knees|Chop his near arm, drive forward|Pull him back on top of you|Lift him straight up|Ride high on his shoulders|Take away the arm holding him up and push through the gap. Riding high lets him shake you off.|H|FLATTENED!|He ends up on top of you.|He just stays heavy.|He shakes you off the front.
W|turtle|He starts to stand up from the bottom|Hold his waist, lift one ankle|Let go and circle|Pull his shoulders back|Hang on with straight arms|He can’t stand on a foot you’re holding. Drive into him and he goes back down.|T|MAT RETURN!|He gets up and faces you.|He falls on top of you.|He peels your hands off.
W|mFlat|You have him on his back|Chest on chest, hold his head and arm|Sit up to look at the ref|Grab one leg only|Slide down to his hips|Pressure on his chest keeps both shoulders down. That’s the pin.|H|PINNED!|He slips a shoulder off the mat.|His shoulders are free to move.|He sits right up.
W|duck|His head is under your chest|Spin behind him|Lift his head up|Lie down on your back|Step back and let go|His arms can’t follow you around. Keep your weight on him and go to the side.|S|TWO POINTS!|You let him out.|You give up the top.|He stands up and faces you.
W|circR|He steps to your right|Shoot as his foot lands|Shoot once both feet are set|Reach with your arms first|Wait for him to stop|For a moment his weight is stuck on that leg. He can’t sprawl off it.|T|TAKEDOWN!|+It can work, but he’s balanced again.|He sprawls before you get there.|You miss the only good moment.
W|lean|He pulls away hard from your tie-up|Go with him, shoot|Pull him back to you|Let go and rest|Hold tighter and stand still|He’s already moving backward. Drive the same way and he can’t stop.|T|TAKEDOWN!|He’s stronger going that way.|You let him set up again.|He gets loose and moves away.
W|hug|He gets a body lock, head on one side|Hips back, peel his hands|Stand tall and squeeze his head|Lean backward|Step your feet together|Hips away means he can’t lift you. Then his grip is just two hands you can break.|E|ESCAPED!|+His head is stuck, but so are you.|He lifts you when you lean back.|He tips you right over.
O|southJ|The southpaw jabs with his right hand|Slip left, straight right|Slip right, left hook|Lean back, then jab|Duck low, right hook|Slipping outside his front hand takes you away from his left. Your right hand goes straight down the middle.|dL PRH|KNOCKOUT!|You slip right into his left hand.|+You’re safe, but the jab falls short.|You duck into his left uppercut.
O|southL|The southpaw steps in with his left hand|Left foot outside, straight right|Left foot inside, straight right|Step straight back, jab|Slip left, left uppercut|With your foot outside his, his left misses past you and your right has a clear lane.|dL PRH|KNOCKOUT!|You stand right in line with his left.|+You’re safe, but he gets to keep coming.|You slip toward his front hook.
O|south|The southpaw keeps slapping your jab down|Left hook around his hand|Same jab, harder|Left uppercut into his hand|Jab lower at the same hand|His hand is waiting for something straight. A hook goes around the outside of it.|PLH|KNOCKOUT!|He’s already there to slap it.|It runs into his glove.|+It can touch him, but he’s still slapping it.
O|south|Your front hands keep bumping with the southpaw|Hand on top of his, straight right|Hand under his, then jab|Pull yours back and wait|Push his hand harder|Pin his front hand for a second and nothing blocks your right.|PRH|KNOCKOUT!|He’s on top, so his jab lands first.|You give him the hand fight.|You lean on him and lose your balance.
O|south|The southpaw’s front foot gets outside yours|Step left, back outside his|Stay there and jab|Step to your right|Square up and hook|Whoever has the outside foot has the clear power punch. Take it back before you throw.|PRH|KNOCKOUT!|His left hand has a clear lane.|You step into his left hand.|You open your whole middle to him.
O|southH|The southpaw hooks with his front hand|Left glove up, straight right|Right glove up, left hook|Slip left, then jab|Lean back, left hook|His front hook comes at your left side. Block it there and your right lands while his arm is out.|PRH|KNOCKOUT!|The hook lands on your open left side.|You slip into it.|+You’re safe, but the hook falls short.
O|lowkL|The southpaw kicks the inside of your front leg|Lift the foot, right hand back|Turn your knee inward|Lean on it and jab|Reach down to catch it|Lift the foot and his kick swings through. He lands square, right in front of your right hand.|PRH|KNOCKED DOWN!|His shin hits the soft inside of your thigh.|A planted leg takes all of it.|You reach low and leave your face open.
O|southC|The southpaw circles to your left|Left hook to stop him|Right hook|Right body kick|Chase with a straight right|He’s moving away from your right side. The left hook meets him on the way.|PLH|KNOCKOUT!|It chases him.|+It can reach, but he’s moving away from it.|You follow him and never cut him off.
O|heavyS|The southpaw’s weight is on his front leg|Left low kick|Left body kick|Low kick his back leg|Right uppercut|His front leg is right across from your left leg. He can’t lift it with his weight on it.|KLG|LEG KICK TKO!|It hits his arm and his back.|It’s too far to reach.|He’s not close enough for it.
O|south|The southpaw is only watching your right hand|Fake the right, left hook|Throw the right harder|Fake the jab, then jab|Wait with him|He moves his guard for the right. The hook comes from the side he forgot.|PLH|KNOCKOUT!|He’s been waiting for exactly that.|+It scores, but it doesn’t use his mistake.|He gets to go first.
O|leanS|The southpaw leans back from your right hand|Follow with a right body kick|Another right hand|Left hook|Right uppercut|Leaning back pulls his head away but leaves his open side out in front of you.|KRB|BODY KICK KO!|His head is out of range.|It falls short.|He’s too far for an uppercut.
O|southL|The southpaw loads his left hand from far away|Front kick to the belly|Right hook from here|Lean in and jab|Stand still and block|Your leg is longer than his arm. Hit him before he gets close enough to throw.|F|STOPPED COLD!|You can’t reach him with it.|You lean into his left hand.|+You’re covered, but he gets to land.
J|half|You’re on top. His legs trap one of your feet|Underhook, flatten him, knee through|Sit up tall, pull the foot|Lean back, grab his foot|Hug his head and wait|The underhook keeps him flat. A flat man can’t stop your knee from sliding out.|H|GUARD PASSED!|He sits up and goes to your back.|He follows you up and gets on top.|+You’re safe, but he gets the underhook.
J|half|In half guard he turns on his side to get under you|Drive your shoulder, put him flat|Let him have it|Reach for his far leg|Put your head on the mat|On his side he can sweep you. Flat on his back he can’t do much.|H|FLATTENED!|He goes out the back door.|You lift your chest and he slides under.|+It slows him, but he keeps his side.
J|openG|He’s on his back with his feet up at you|Grab both ankles, step around|Dive between his legs|Put one arm under his leg|Stand still, hands up|Control his feet and you decide where they go. Throw them aside and walk around.|H|GUARD PASSED!|He closes his legs around you.|That’s how triangles start.|He sweeps you or stands up.
J|openG|He’s on his back and his feet drop to the mat|Pin his knees, go around|Step back and wait|Sit down with him|Jump over his head|With his feet down nothing is pushing you away. Pin his knees before they come back up.|H|GUARD PASSED!|He puts his feet back up.|You give up standing over him.|+It can work, but he can grab you in the air.
J|seat|He sits up and reaches for your legs|Push him flat, then pass|Step close, feet together|Kneel and hug him|Turn your back|Sitting up is how he starts takedowns. On his back he has to start over.|H|GUARD PASSED!|He grabs both legs.|+You’re safe, but he’s already up.|You give him your back.
J|bHalf|He’s in your half guard with his chest low|Get on your side, underhook|Flat on your back, hug his head|Turn away from him|Push his face, arms straight|On your side with an underhook you can sweep or take his back. Flat, you’re stuck.|E|GUARD BACK!|He flattens you and passes.|He takes your back.|A straight arm gets attacked.
J|bHalf|You have the underhook and he leans forward|Slide out and take his back|Lie flat and wait|Hug his head|Push him backward|His weight is going over you. Go under his arm and come out behind him.|W|ON TOP!|He smashes you flat.|You lose the underhook.|You push against all his weight.
J|bKnee|He puts his knee on your belly|Push the knee, hips away|Push his chest, arms straight|Turn your back to him|Hug his leg and wait|Move the knee and your hips together and there’s room for your own knee to come in.|E|GUARD BACK!|That’s a free armbar for him.|He takes your back.|+It slows him, but all his weight stays on you.
J|guard|His legs are locked behind your back|Stand up, then open his legs|Lean in, elbows wide|Reach back with both hands|Pull on his collar|Standing takes his weight off the mat and his ankles can’t hold you.|E|GUARD OPEN!|Wide elbows give him your arms.|He sits up and attacks your neck.|+It keeps him busy, but his legs stay locked.
J|mTurn|You’re in mount. He turns on his side to escape|Slide a knee behind his back|Sit on his hips|Push him flat again|Let him turn|With one knee behind his back you follow him, and his arm and neck are both right there.|H|STILL ON TOP!|He slides out under you.|+It can work, but he keeps trying.|He gets to his knees.
J|chin|You have his back. He slides to one side|Hooks tight, pull him back up|Drop the hooks, grab his legs|Lie flat and squeeze|Cross your feet|Keep your chest on his back. If your hips stay behind his, he can’t turn in.|H|BACK CONTROL!|He turns and ends up on top.|+You hold on, but he keeps sliding.|He can attack your ankle.
J|turtle|He’s in turtle with his elbows tight|Weight on his hips, then hook|Jump on his shoulders|Pull him from the front|Stand up and wait|Weight on his hips opens a gap by his knee. Your foot goes in there.|H|BACK TAKEN!|He rolls you off the front.|+It holds him, but his back is right there.|He gets up.
J|front|He’s on his knees with his head under your chest|Guillotine choke|Rear naked choke|Triangle choke|Americana|His neck is right in front of you. Wrap it and pull it to your chest.|X|HE TAPS!|You need to be behind him.|You need your legs around him.|His arms are posted on the mat.
J|front|He puts both hands on the mat to stand up|Snap him down, spin behind|Lift him up by the head|Back away|Lie on top of his head|With both hands on the mat he can’t stop you from going around.|S|BACK TAKEN!|You help him stand.|You give him room to get up.|+It holds him, but he can grab your legs.
J|grip|He pulls you forward by your collar|Stay tall, strip the grip|Pull back as hard as you can|Bend over and push|Drop to your knees|A tall back makes you hard to pull down. Break the grip and he has nothing.|E|GRIP BROKEN!|+You stay up, but he still has the grip.|Your head is down for a choke.|He goes right around you.
J|bTall|He brings one knee up to open your guard|Feet on his hips, hold his sleeves|Squeeze your legs harder|Lie flat, let him open it|Turn onto your side|Open it on your terms. Feet on his hips keep him away and sleeves keep him from passing.|E|GUARD KEPT!|+It holds for a bit, but your legs get tired.|He passes right away.|He goes to your back.
J|bLow|He drives both arms under your legs|Hands on his head, hips away|Hug his neck and wait|Grab his belt|Straighten your legs|He wants to fold you up. Push his head and move your hips so his weight misses you.|E|GUARD BACK!|+It can slow him, but you’re still being folded.|You hold him on top of you.|Your legs go flat and he passes.
J|bSide|In side control he reaches across for your far arm|Elbow in tight, get on your side|Push his face with that arm|Leave it and rest|Reach over his back|He needs that arm for a kimura. Hide it and he has to start over.|E|SAFE!|You hand him the arm.|He locks it up.|+It can work, but he can still trap it.
J|mUnder|On top, his near arm reaches behind you|Kimura|Triangle choke|Rear naked choke|Armbar with your legs crossed|His arm is bent with his hand pointing down. Lock your hands around it and turn it.|X|HE TAPS!|Your legs aren’t around his neck.|He’s facing you.|+The arm is there, but you’d lose the top.
J|bMount|He’s in mount with both hands on the mat above you|Hug his waist, bridge and turn|Push his hips, arms straight|Lie still|Turn onto your stomach|With his hands up high he’s light on his hips. Hold him close and roll.|W|REVERSED!|+It can make room, but your arms are out.|He settles in.|He takes your back.
W|front|You have his head in a front headlock|Pull his arm, spin behind|Squeeze his head and wait|Lift him straight up|Sit back to your hip|Pull the arm he’s leaning on and there’s nothing stopping you from going around.|S|TWO POINTS!|+It holds him, but there are no points in it.|He gets under you.|You end up on the bottom.
W|front|From his knees he reaches for your legs|Hips back, weight on his neck|Stand up straight|Lean over and hug his back|Kneel down with him|He can only finish if your hips are close. Keep them far and heavy.|S|STUFFED!|He gets both legs.|You help him lift you.|+You’re safe, but you gave up your angle.
W|tie|He pulls your head down|Head up, push his elbow off|Pull back hard|Put your head on his chest|Grab his other hand|His elbow holds the grip together. Push it across and the hand slides off.|E|BROKE FREE!|He pulls and snaps you down.|+It’s safe, but he still has your head.|He still has the hand that matters.
W|tie|His elbow comes up while he ties up|Duck under that arm|Push the elbow higher|Tie up the same way|Step back|A high elbow is an open door. Go under it and you come out behind him.|T|BEHIND HIM!|+It lifts him, but you don’t go anywhere.|You’re even again.|You waste the opening.
W|single|He has your leg and stands up with it|Overhook his arm, hips into him|Hop straight back|Push on his chest|Grab his head and jump|Your hip on his shoulder and a tight overhook stop him from lifting any higher.|H|STOPPED!|He runs you over.|+It makes a little room, but he keeps the leg.|He dumps you.
W|shoot|He shoots and his hands hit the mat|Go behind him right now|Stay in front and push|Pull him back up|Back up and reset|Hands on the mat can’t grab you. Go around before he picks them up.|S|TWO POINTS!|+You’re safe, but he recovers.|You help him stand.|You let him off for free.
W|turtle|On the bottom, he slides his hips out|Follow him, chest on his back|Hold his wrist only|Lean the other way|Let go and stand|Your chest is what holds him. Move where his hips move and he runs out of room.|H|STILL ON TOP!|He pulls away and faces you.|+It slows him, but there’s a gap now.|He gets away.
W|turtle|He’s curled up tight on the bottom|Arm under his, turn him over|Push on his head|Lie on top and rest|Pull both his feet|That’s a half nelson. His arm is the handle that rolls him onto his back.|H|NEAR FALL!|He tucks in tighter.|+You keep the top, but you can get called for stalling.|He crawls away.
W|mBuck|He bridges to get off his back|Chest low, legs wide|Sit up on top of him|Grab his legs|Lift his head high and lean back|Wide legs stop the roll. A low chest puts his shoulders back down.|H|PINNED!|He rolls you right over.|His shoulders come up.|+You have his head, but your weight is off him.
W|mUnder|You have him down and he sits up|Drive his head back down|Pull him to you|Let him up, start over|Hold his feet|Where his head goes his back follows. Put it on the mat.|H|FLATTENED!|You help him up.|You give up the pin.|+It keeps him there, but he’s sitting up now.
W|armsUp|He reaches for your head with both hands|Lower your hips, double-leg|Reach for his head too|Push his arms down|Step back|His arms are up, so nothing is guarding his legs.|T|TAKEDOWN!|You stand tall and even.|+It clears his hands, but his legs were open.|He gets to try again.
W|square|He stands with his feet side by side|Double-leg, drive forward|Snap him to the side|Pull him forward by one arm|Shoot and stop at his knees|Square feet can’t push back. Drive straight through him.|T|TAKEDOWN!|+It can move him, but he resets.|He steps and stays up.|You stop where he can sprawl.
W|circL|He steps to your left|Single-leg on the leg he steps with|Wait until he stops|Shoot where he was standing|Reach with both arms|The leg he steps on has all his weight, so he can’t pull it back.|T|TAKEDOWN!|He’s balanced again by then.|He’s not there anymore.|You’re leaning and he snaps you down.
W|hug|He squeezes your waist and starts to lift|Hook his leg with your foot|Jump up with him|Lean back|Hold your breath|He can’t lift you while your foot is hooked around his leg.|H|STILL STANDING!|You help him throw you.|+It adds a little weight, but he follows you down.|He throws you.
W|hug|You each have one arm under|Swim your other arm inside|Squeeze his head|Push with your outside arm|Stand up tall|Two arms inside controls his whole body. Whoever gets there first decides what happens.|H|INSIDE CONTROL!|He swims inside first.|+It keeps space, but you’re still even.|Tall is easy to lift.
W|thai|He locks his hands behind your head|Lift his elbow, duck out|Bend down and push|Pull straight back|Lock yours on his head|Lift one elbow and there’s a gap. Your head comes out and you’re beside him.|T|BEHIND HIM!|He pulls you to the mat.|He’s stronger in that direction.|+You’re even, but nobody gains anything.
W|duck|He bends and reaches for your ankle|Hips back, weight on his head|Pull your foot up high|Bend down with him|Step forward|Move the foot away and make him carry you. He can’t finish with your weight on his neck.|S|STUFFED!|You’re on one leg and he runs through you.|+You’re safe, but he can still grab a leg.|You give him the leg.
W|st|He steps in and his front foot is close|Push his head, grab that ankle|Push his chest|Reach for the ankle only|Grab his back foot|That’s an ankle pick. Pushing his head puts his weight on the foot you’re taking.|T|ANKLE PICK!|+It moves him, but he steps back.|Without the push he just steps away.|It’s too far to reach.
W|lean|He’s leaning back on his heels|Drive in, trip his leg|Pull him toward you|Snap his head down|Wait for him to stand up|He’s halfway down already. Push the way he’s leaning and take away his foot.|T|TAKEDOWN!|You fix his balance for him.|+It can work, but he’s leaning the other way.|You miss the moment.`;
/* chains of questions: position:first words of the best move */
const COMBOS={
"mma": [
[
"Slip and finish",
"jab:Slip right",
"shell:Left hook",
"ribs:Right head"
],
[
"Chop him down",
"jab:Right low kick as",
"lean:Fake",
"dropR:Left hook"
],
[
"Take it down",
"hook:Duck under",
"guard:Sit up",
"mPush:Armbar"
],
[
"Cage work",
"cageShell:Mix",
"cage:Double-leg",
"mTurn:Hooks"
],
[
"Catch him",
"kick:Catch",
"mFlat:Americana"
],
[
"Stop the storm",
"rushFar:Front",
"away:Keep",
"duck:Uppercut"
],
[
"Stuff the shot",
"shoot:Sprawl, spin",
"turtle:Hooks",
"chin:Rear"
]
],
"box": [
[
"Catch and break",
"jab:Catch",
"shell:Left hook",
"dropL:Straight"
],
[
"Slip city",
"cross:Slip left",
"tired:Step in",
"dropR:Left hook"
],
[
"Under and up",
"hook:Duck",
"duck:Right upper",
"cage:Go to"
],
[
"Trick the jab",
"parry:Fake",
"lean:Double",
"flare:Uppercut"
]
],
"kick": [
[
"High to low",
"high:Both",
"heavy:Right low",
"ribs:Right head"
],
[
"Slip and chop",
"jab:Slip right",
"shell:End with",
"check:Fake"
],
[
"Knock it aside",
"teep:Sweep",
"square:Front",
"dropL:Right head"
],
[
"Cut him off",
"circR:Right body",
"cage:Left hook",
"away:Keep"
]
],
"thai": [
[
"Win the clinch",
"thai:Hands",
"hug:Push",
"duck:Knee"
],
[
"Scoop and cut",
"teep:Scoop",
"flare:Elbow",
"armsUp:Knee"
],
[
"Close range",
"elbow:Glove",
"square:Front",
"knee:Turn"
]
],
"bjj": [
[
"Grip to finish",
"grip:Break",
"shoot:Sprawl",
"front:Guillotine"
],
[
"Pass and submit",
"openG:Grab",
"mPush:Walk",
"mFlat:Americana"
],
[
"From the bottom",
"bLow:Hands",
"bTall:Hip bump",
"mCover:Open"
],
[
"Escape and attack",
"bMount:Elbow",
"bOne:Triangle"
],
[
"Take the back",
"turtle:Weight",
"mTurn:Hooks",
"chin:Rear"
]
],
"wre": [
[
"Level change",
"tie:Head up",
"armsUp:Lower",
"mFlat:Chest"
],
[
"Go behind",
"tie:Duck",
"turtle:Hold",
"turtle:Arm under"
],
[
"Counter wrestler",
"shoot:Go behind",
"turtle:Follow",
"mBuck:Chest"
],
[
"Heavy hips",
"duck:Hips",
"front:Pull",
"mUnder:Drive"
]
]
};
/* names and giveaways for the film room */
const TELLS={
"st": [
"Fighting stance",
"Hands home, weight even. This is your baseline. Everything else is a change from it."
],
"dipL": [
"Dips to your left",
"His shoulder on that side drops first, then his head follows it."
],
"dipR": [
"Dips to your right",
"His shoulder on that side drops first, then his head follows it."
],
"shell": [
"High guard",
"Both gloves glued to his forehead. Look under his elbows, not at his hands."
],
"low": [
"Hands low, chin up",
"You can see his whole neck. His hands have a long way to travel."
],
"lean": [
"Leans back",
"His belt line goes forward while his head goes back. The front leg gets stuck."
],
"duck": [
"Bends down",
"You see the top of his head. If you can’t see his eyes, he can’t see you."
],
"dropR": [
"Right hand drops",
"One side of his jaw shows. Watch for it right after he punches."
],
"dropL": [
"Left hand drops",
"His jab hand comes back low, or never comes back up."
],
"heavy": [
"Heavy on the front leg",
"His front knee is past his toes and his back heel is light."
],
"south": [
"Southpaw stance",
"Right foot and right hand in front. His belly points at your right leg."
],
"flare": [
"Elbows wide",
"Daylight between his elbows and ribs, and a gap up the middle."
],
"square": [
"Square stance",
"Both feet line up and you can see his whole chest."
],
"far": [
"Backs straight up",
"He gets smaller, and his feet move back without turning."
],
"circR": [
"Circles to your right",
"His foot on that side moves first. That’s where he’s going."
],
"circL": [
"Circles to your left",
"His foot on that side moves first. That’s where he’s going."
],
"ribs": [
"Protecting his ribs",
"His elbows pin in and his shoulders roll forward. His face says it too."
],
"cageShell": [
"Shelled up on the cage",
"Back touching the fence, feet together, not punching back."
],
"cage": [
"Tall on the cage",
"His hips are straight and his feet are close. He can’t step back."
],
"parry": [
"Reaches for your jab",
"His back hand leaves his cheek before your punch even comes."
],
"roll": [
"Shoulder roll",
"He turns sideways and his chin hides behind his front shoulder."
],
"cross2": [
"Crossed feet",
"Watch his ankles. For one step they pass each other."
],
"check": [
"Lifts his front leg",
"His hips shift back a little, then the knee comes up."
],
"away": [
"Turns his face away",
"His chin points off to the side. He isn’t looking at you."
],
"tired": [
"Tired",
"Mouth open, hands sagging, shoulders going up and down."
],
"hook": [
"Wide right hand",
"His elbow comes up and out before the fist moves."
],
"hookL": [
"Left hook",
"His front elbow lifts level with his shoulder and his weight shifts."
],
"jab": [
"Jab",
"His front shoulder twitches forward. The hand comes straight, with no windup."
],
"cross": [
"Straight right",
"His back heel lifts and his hip turns. The hip moves before the hand."
],
"upper": [
"Right uppercut",
"His right hand dips and his knees bend. He goes down before going up."
],
"kick": [
"Right body kick",
"His front foot turns out and his right hip opens up."
],
"kickL": [
"Left body kick",
"He switches his feet or skips first, then the left hip opens."
],
"high": [
"Right high kick",
"Same start as a body kick, but he leans away more."
],
"highL": [
"Left high kick",
"He leans away from the kicking side and his arm swings down."
],
"lowk": [
"Low kick",
"His eyes or head drop a little, and his hands often drop too."
],
"teep": [
"Front kick",
"His knee comes straight up in front before the foot shoots out."
],
"knee": [
"Flying knee",
"He takes a quick running step and his hands reach for your head."
],
"spin": [
"Spins",
"You see his back. He can’t see you for that moment."
],
"elbow": [
"Elbow",
"He’s close, and his elbow comes up higher than his fist."
],
"rush": [
"Rushes in",
"Head forward, both hands wide. He stops thinking about defense."
],
"rushFar": [
"Runs at you",
"Big steps from far away. He can’t change direction."
],
"bodyL": [
"Low hook at your right side",
"His front knee bends and his shoulder dips on that side."
],
"hold": [
"Holding your leg",
"Both his hands are busy with your leg, so his face is open."
],
"southL": [
"Southpaw left hand",
"His back heel lifts and his left hip turns through."
],
"southJ": [
"Southpaw jab",
"The front hand is on the other side now. It comes at an angle."
],
"southH": [
"Southpaw front hook",
"His front elbow lifts level, right next to your left side."
],
"lowkL": [
"Kick to your inside leg",
"His back foot comes low, straight at the inside of your thigh."
],
"southC": [
"Southpaw circling left",
"He’s moving away from your power hand on purpose."
],
"heavyS": [
"Southpaw heavy on front leg",
"His right knee is past his toes. That leg is stuck."
],
"leanS": [
"Southpaw leaning back",
"His head goes away but his belly stays right there."
],
"shoot": [
"Shoots for your legs",
"His head level drops all at once. Watch his hips, not his hands."
],
"single": [
"Has your front leg",
"His head is tight on your thigh with both hands behind your knee."
],
"hug": [
"Body lock",
"His head goes to one side and his hands meet behind you."
],
"armsUp": [
"Arms high in the clinch",
"His armpits are open. That’s your way in."
],
"thai": [
"Double collar tie",
"Both forearms on your chest, hands behind your head."
],
"tie": [
"Collar tie",
"One hand on your neck with the elbow resting on your chest."
],
"grip": [
"Collar grip",
"One straight arm holding your jacket. The pull comes next."
],
"mCover": [
"Mount: covering up",
"Both forearms over his face, elbows tight."
],
"mPush": [
"Mount: straight arms",
"His elbows lock out. The arms are straight and off his chest."
],
"mTurn": [
"Mount: turns over",
"One shoulder comes off the mat, then his chest turns down."
],
"mBuck": [
"Mount: bridging",
"His feet pull in close to his hips right before he bucks."
],
"mFlat": [
"Side control: arm flat",
"His arm is on the mat, bent like he’s waving."
],
"mUnder": [
"Sits up",
"His head lifts first and one elbow plants on the mat."
],
"turtle": [
"Turtle",
"On hands and knees. Look for gaps between his elbows and knees."
],
"chin": [
"Back control: chin up",
"You can see space between his chin and chest."
],
"guard": [
"In his guard",
"His legs are around you. Feel for his ankles coming apart."
],
"half": [
"Half guard",
"Both his legs are wrapped around just one of yours."
],
"openG": [
"Open guard, feet up",
"His feet are between you and him. They’re his defense."
],
"seat": [
"Sitting guard",
"His back is off the mat and his hands are reaching."
],
"bTall": [
"In your guard: tall",
"His head is over his hips and he’s hard to reach."
],
"bLow": [
"In your guard: low",
"His head is close to your chest and his neck is out."
],
"bOne": [
"In your guard: one arm in",
"One hand is on your belly and the other is outside your leg."
],
"bMat": [
"In your guard: hand on the mat",
"His palm is flat on the floor beside you."
],
"bArm": [
"In your guard: straight arm",
"He’s pushing down with his elbow locked."
],
"bPunch": [
"In your guard: big punch",
"He rises up and his fist goes back behind his ear."
],
"bMount": [
"He has mount",
"He’s on your belly with a knee on each side."
],
"bStand": [
"He stands over you",
"You see his whole body and his hands can’t reach you yet."
],
"bSide": [
"He has side control",
"His chest is across yours and his legs are off to one side."
],
"bHalf": [
"In your half guard",
"He’s low and heavy with his head to one side."
],
"bKnee": [
"Knee on your belly",
"One knee on your stomach, the other foot out wide."
],
"front": [
"Front headlock",
"He’s on his knees and you see the back of his neck."
]
};
