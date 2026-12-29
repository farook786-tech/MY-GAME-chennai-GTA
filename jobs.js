// A continuous story in the city. Every objective is resolved in world coordinates.
const places={
 beach:[0,30],tea:[-30,60],home:[-30,120],clinic:[-15,137],school:[-60,30],field:[-45,-8],lab:[-30,-90],harbour:[-105,111],garage:[-90,60],market:[-60,-120],station:[-105,20],bridge:[-120,-60],depot:[-90,-120],pier:[0,-120],press:[-60,-30],roof:[-120,120],studio:[-90,-30],light:[0,-45],gate:[-105,-98],bus:[-60,90],pier2:[0,90],cafe:[-90,0],college:[-30,-30],court:[-120,30],mill:[-60,-90],park:[-30,-150],office:[-60,150]
};
const scene=(type,where,title,line)=>({type,where,title,line});
const meet=(p,n,l)=>scene('talk',p,n,l),item=(p,n,l)=>scene('take',p,n,l),drive=(p,n,l)=>scene('drive',p,n,l),rescue=(p,n,l)=>scene('collect',p,n,l),foot=(p,n,l)=>scene('foot',p,n,l),photo=(p,n,l)=>scene('photo',p,n,l);
const chase=(p,n,l)=>scene('chase',p,n,l),tail=(p,n,l)=>scene('tail',p,n,l),lose=(p,l)=>scene('escape',p,'Lose the patrol',l),yard=l=>scene('fight','harbour','Free the yard',l);
const jobs=[
['The stolen frame','Coach',[
chase('beach','Intercept the van','{player}! Orange van-la namma camera irukku. Catch it!'),
item('light','Recover the camera','They dropped the case by the lighthouse. Get off the bike.'),
meet('field','Find Coach','The memory card is missing. Bring me the case.'),
photo('field','Photograph the seal','See that stamp? Someone signed this ground away.')]],
['The missing signature','Vicky',[
rescue('tea','Pick up Vicky','I drove that van last week. Come get me.'),
drive('station','Take Vicky to the station','I’ll tell the inspector what I saw.'),
foot('station','Catch the courier','That man took my statement!'),
item('press','Find the carbon copy','There’s a second copy at the print shop.')]],
['A street that remembers','Amma',[
meet('home','See Amma','Your school sent this photo. You were ten.'),
item('school','Find the class register','Appa kept a receipt in the old register.'),
photo('office','Check the land number','The plot number on that receipt belongs to the school.'),
meet('lab','Ask your project guide','My old professor can compare those two stamps.')]],
['Blue paint','{player}',[
drive('garage','Visit Vicky’s garage','Fresh blue paint on the case.'),
tail('garage','Follow the contractor','Keep the car in sight. Let it lead you to the storehouse.'),
photo('depot','Capture the number plate','Same plate as the one in the garage log.'),
lose('depot','A patrol thinks you stole that car. Break away!'),
meet('cafe','Report to Vicky','I’ll hide the print until morning.')]],
['No passengers','Vicky',[
rescue('bus','Find the stranded driver','Someone left a driver behind. Get there with a ride.'),
drive('clinic','Reach the clinic','He’s conscious. Take the coast road.'),
meet('clinic','Talk to the driver','I didn’t steal the card. My helper hid it.'),
foot('pier2','Find the helper','He’s scared. Catch up and tell him I’m safe.'),
item('light','Collect the locker key','The key is under a blue fishing net.')]],
['Yard nine','Driver',[
drive('roof','Approach the yard','The locker is between the red containers.'),
yard('Three guards. Fight on foot, or open Phone for a quiet way in.'),
item('harbour','Open the locker','That’s the original match card!'),
lose('harbour','The alarm went off. Lose the lights behind you.'),
drive('lab','Deliver the card','Don’t let them get another copy.')]],
['Two cameras','Coach',[
meet('lab','View the footage','One angle is blocked. Remember Nila’s old phone?'),
photo('school','Recreate the school angle','Start where the annual day camera stood.'),
photo('field','Line up the pole','You vanished behind a taller teammate here.'),
item('home','Take the old phone','Amma kept the phone in the sewing box.'),
drive('college','Sync the two angles','Frame 214. That’s my orange lace.')]],
['The wrong bus','Nila',[
meet('bus','Meet Nila at the stop','I’m here for one evening. I kept your old clips.'),
chase('bus','Catch the luggage van','They loaded the wrong bag!'),
item('market','Collect Nila’s bag','It’s at the flower stall.'),
rescue('tea','Pick up Nila','One last ride?'),
drive('pier','Drop her at the coast','You were my first call for four years. Bye, {player}.')]],
['The cropped file','{player}',[
meet('press','Speak to the editor','The clip they published ends before the touch.'),
tail('press','Trail the editor’s car','Find out who paid for the cut.'),
photo('court','Photograph the handover','That envelope carries a municipal seal.'),
foot('court','Stop the messenger','He’s running with the other half.'),
drive('station','Deliver both halves','The inspector wants the original envelope.')]],
['White headlamps','Inspector',[
meet('station','Meet the inspector','A witness has agreed to come forward.'),
rescue('park','Collect the witness','He’s waiting behind the last bus stand.'),
drive('studio','Take him to the studio','He wants his testimony on camera.'),
lose('studio','That second patrol isn’t with me. Go!'),
meet('home','Check on Appa','He’s been waiting at the door since sunset.')]],
['First salary','Appa',[
item('lab','Pick up the first payslip','You promised your mother a quieter machine.'),
drive('market','Find the tailor','Show him this old serial number.'),
item('market','Collect the machine','He remembers her from the school-fee days.'),
drive('home','Take the machine home','No more stitching past midnight, Amma.'),
meet('tea','Have tea with Appa','He orders the expensive dosa. You pay.')]],
['A bad call','Coach',[
meet('field','Meet the junior captain','Their families have been told to leave the ground.'),
chase('college','Stop the notice van','They are pasting fake eviction orders.'),
photo('gate','Record the dispatch code','That code belongs to a private courier.'),
item('mill','Recover the dispatch book','Find the book before the paper goes for scrap.'),
drive('press','Take the book to print','The children need a real copy.')]],
['Through her lens','Yazhini',[
meet('light','Meet the photographer','You asked about my timestamps three times. What about the photograph?'),
rescue('studio','Pick up Yazhini','I found another angle. Bring a ride.'),
drive('pier2','Visit the fishing boats','A fisherman filmed the night they moved the fence.'),
photo('pier2','Capture the reflection','The van is visible in the shop window.'),
meet('tea','Tea without a laptop','Indha vaati phone-um bag-la vechidu.')]],
['Night shift','Vicky',[
drive('garage','Check the garage','Someone came looking for the backup.'),
foot('garage','Catch the lookout','He grabbed the address book.'),
chase('cafe','Intercept his getaway car','His partner is heading east.'),
lose('cafe','Get clear before you lead them back to Coach.'),
meet('field','Warn the team','We need to move the equipment tonight.')]],
['The last kit bag','Coach',[
item('field','Collect the team kit','The first bag has every medal we ever won.'),
drive('school','Move the school records','Keep the books with the trophies.'),
rescue('clinic','Pick up the groundskeeper','He won’t leave without his dog.'),
drive('home','Bring them to Amma','There is space in the back room.'),
meet('office','Find the surveyor','The signature on the sale deed isn’t mine.')]],
['The ledger','Surveyor',[
tail('office','Follow the records car','The ledger travels in the orange van.'),
photo('bridge','Record its destination','That building was supposedly empty.'),
foot('bridge','Catch the bookkeeper','Don’t hurt him. Just get close.'),
item('depot','Recover the ledger','Page seven lists the real owner.'),
drive('station','Hand over the ledger','I’ll enter it into evidence myself.')]],
['No signal','Yazhini',[
meet('studio','Check the interview','The studio lost power during the interview.'),
item('lab','Borrow a battery pack','Your old lab still has the original kit.'),
rescue('market','Find the technician','He can salvage the recorder.'),
drive('studio','Bring back the technician','We get one attempt before the battery dies.'),
photo('studio','Save the final frame','There’s the missing signature.')]],
['The decoy','Inspector',[
drive('station','Get the decoy case','We need them looking at the wrong car.'),
chase('station','Intercept the scout','Get close enough for him to see the case.'),
lose('station','Pull the patrol away from the press office.'),
drive('roof','Leave the decoy','The empty bag goes by the west gate.'),
meet('cafe','Return to Vicky','The real one never left the tea shop.')]],
['Red containers','Vicky',[
meet('cafe','Find the spare key','My spare key’s gone. Someone’s inside the garage.'),
tail('garage','Trail the thieves','Stay far enough back to see where they turn.'),
yard('The cameras are back. Fight, or use Phone for a quiet way in.'),
rescue('harbour','Get Vicky out','He’s behind the last container. Bring a vehicle.'),
drive('clinic','Take him for treatment','He’s still joking. That’s a good sign.')]],
['The appeal','{player}',[
item('clinic','Collect Vicky’s statement','He signed it with his left hand.'),
drive('court','File the appeal','The clerk needs the original memory card too.'),
item('lab','Collect the sealed card','The replay has both angles now.'),
chase('college','Stop the forged copy','They sent a fake ahead of us.'),
drive('court','Return with both files','Let the judge see the difference.')]],
['Blackout','Coach',[
rescue('school','Collect Coach','The juniors are playing their last fixture here.'),
drive('field','Bring her to the ground','The network just died. Our replay is offline.'),
item('lab','Recover the laptop','You built this for a day like today.'),
drive('field','Return with the replay','We can still settle the appeal.'),
meet('field','Show both captains','The point goes to the visitors. Our captain shakes his hand.')]],
['The handshake','Yazhini',[
photo('field','Frame the handshake','That is the picture I was waiting for.'),
drive('press','Reach the newsroom','The editor wants the whole story.'),
foot('press','Catch the last courier','We need his copy of the withdrawal order.'),
item('court','Collect the ruling','The ground belongs to the school.'),
meet('beach','Meet Yazhini at sunset','For once, can we stay until the tea gets cold?')]],
['Two keys','Yazhini',[
meet('studio','Pick up the studio keys','One for our flat. One for the photo studio.'),
item('home','Collect the doorframe','Appa saved every pencil mark.'),
drive('garage','Get Vicky’s tools','We’ll put that frame in the Saturday lab.'),
rescue('bus','Pick up Amma','Her fee tin is full of pencils now.'),
drive('field','Bring her to the opening','She wants to be the first one there.')]],
['The second bell','{player}',[
meet('field','Meet the new captain','“Anna, naan konjam short. Enna team-la eduppaangala?”'),
item('school','Bring the old whistle','Coach kept it tied to an orange lace.'),
drive('field','Return for the opening','The whole street is waiting.'),
meet('field','Give him the whistle','Nee dhaan innikku captain. The boy blows it twice.')]]
];
