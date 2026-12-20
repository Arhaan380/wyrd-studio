const areas = ['Projects','Clients','Finance','Hiring','Sales']
const clients = [
 ['Forma Studio','Maya Rao','9:42 AM','The new cut looks great. Can we see a shorter intro and the revised budget on our call?'],
 ['Orbit Labs','Leo Park','9:18 AM','I’ll send the final product shots by noon.'],
 ['Fieldwork','Ali Khan','8:57 AM','Please send the launch plan today.']
]
// area, client, task, waiting on client, deadline, next step
const tasks = [
 [0,0,'Trim the launch film intro',0,'10:00 AM','Show Maya the six-second opening beside the original twelve-second cut.'],
 [1,1,'Product shots for the edit',1,'12:00 PM','Leo will share the three missing close-ups. Check the shared folder at noon.'],
 [2,0,'Send the revised budget',0,'10:00 AM','Review the ₹85,000 estimate. The shorter intro is included.'],
 [3,0,'Freelance editor shortlist',1,'2:00 PM','Ask Maya to select Anya or Dev for the second cut. Both can start Monday.'],
 [4,2,'Share the launch proposal',0,'3:00 PM','Send Ali the four-week production plan and request a kickoff date.'],
 [1,0,'Confirm the review date',1,'4:00 PM','Ask Maya to confirm Thursday at 3 PM for the final review.'],
 [4,0,'Discuss social cutdowns',0,'5:00 PM','Offer three vertical edits for ₹15,000 as an optional add-on.'],
 [0,2,'Check storyboard captions',0,'6:00 PM','Check spelling and line breaks before exporting the storyboard.']
]
