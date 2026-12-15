export const tracks = [
  {
    slug:'stays', name:'Stays', title:'Cabin & vacation rental websites', headline:['More guests','booking direct.'],
    copy:'Help guests compare your cabins, find open nights and book through the reservation system you already use.',
    example:'Choosing the right cabin', question:'How many people are staying?', unit:'guests', max:12, value:5,
    result:(n:number)=>n<=2?'Cedar Studio · 1 queen bed':n<=6?'River Cabin · 3 bedrooms':'Both cabins or a larger lodge',
    hint:'Show a floor plan, total stay cost and the right calendar for that group. A larger party can ask about neighboring homes.',
    features:['Property pages with beds, bathrooms and room layouts','Local guides that lead back to open dates','A direct booking link for each home or room'],
    faq:['Can I keep Airbnb and my booking engine?','Yes. Keep your listings for discovery. I’ll connect guests on your site to your existing checkout, whether that’s Hostaway, OwnerRez or another booking system.'],
    quote:'Cabin comparison and direct calendar links',price:2500,icon:'M3 30 20 6l17 24M9 22v12h22V22M17 34V23h6v11M26 13V8h4v11M5 34h30'
  },
  {
    slug:'weddings',name:'Weddings',title:'Wedding venue websites',headline:['More wedding','venue tours.'],
    copy:'Show couples how their wedding day fits your venue, from the ceremony layout to the last overnight guest. Make requesting a tour the next step.',
    example:'A wedding weekend',question:'How many people will attend?',unit:'guests',max:180,value:96,
    result:(n:number)=>n<=40?'Garden ceremony · private dining room':n<=120?'Orchard ceremony · barn reception':'Full grounds · tented reception',
    hint:'Give couples a floor plan for their guest count. Collect the wedding month, overnight needs and two possible tour dates in one email.',
    features:['Ceremony and reception layouts by capacity','Package comparisons with lodging and rain plans','Tour requests that include dates and headcount'],
    faq:['What if we quote every wedding individually?','We can show the spaces, ceremony options and inclusions without publishing a rate. Couples send you a date and guest count for a personal quote.'],
    quote:'Wedding weekend planner and tour request',price:3500,icon:'M7 35V19a13 13 0 0 1 26 0v16M12 35V19a8 8 0 0 1 16 0v16M4 35h11m10 0h11M3 21q6 1 6 7M37 21q-6 1-6 7M20 27l-4-4a2.5 2.5 0 0 1 4-3 2.5 2.5 0 0 1 4 3Z'
  },
  {
    slug:'retreats',name:'Retreats',title:'Retreat center and group lodging websites',headline:['Bring groups','together.'],
    copy:'Help organizers plan a retreat around your meeting spaces, meals and sleeping arrangements. Get the details you need for a quote in one request.',
    example:'A team retreat',question:'How big is the group?',unit:'people',max:64,value:18,
    result:(n:number)=>n<=12?'Main house · fireside meeting space':n<=32?'Lodge and cabins · meeting hall':'Full property · hall and breakout rooms',
    hint:'Let the organizer share a suggested setup with the team, then ask about private rooms, dietary needs and backup dates.',
    features:['Sleeping plans for private and shared rooms','Sample schedules with meeting and meal options','A group inquiry your team can quote from'],
    faq:['Can we accommodate several types of groups?','Yes. Give corporate teams, facilitators and families their own sample schedules, then route them to the same group sales inbox.'],
    quote:'Group stay guide and quote request',price:2500,icon:'M3 31 18 10l15 21ZM15 6l18 25M21 6 3 31m11 0 4-8 4 8M2 35h36M29 17l5-10 5 10h-3l3 6h-6M34 23v6'
  },
  {
    slug:'wineries',name:'Wineries',title:'Winery and private event websites',headline:['Fill your','tasting room.'],
    copy:'Give visitors an easy way to reserve a tasting, explore a private dinner or ask about booking the estate for a celebration.',
    example:'A private tasting',question:'How many guests are coming?',unit:'guests',max:90,value:14,
    result:(n:number)=>n<=6?'Tasting room · reserve a table':n<=24?'Barrel room · hosted tasting':'Estate gathering · request a proposal',
    hint:'Keep small parties on your regular reservation system. Give larger groups a private event request with their party size already filled in.',
    features:['Distinct paths for tastings and private events','Seated and standing capacities for each space','Group requests with timing and service preferences'],
    faq:['Will guests still use our current reservation platform?','Yes. I’ll keep your regular tasting links in place and direct special requests to your events team.'],
    quote:'Private tasting and event guide',price:2500,icon:'M11 5h18l2 11a11 11 0 1 1-22 0ZM10 15q5-3 10 0t10 0M20 28v7M13 35h14'
  },
  {
    slug:'experiences',name:'Experiences',title:'Tour and outdoor experience websites',headline:['More trips','booked direct.'],
    copy:'Help travelers choose a guided trip, compare departure options and reach you about private groups without losing their place.',
    example:'A guided paddle',question:'How much time do you have?',unit:'hours',max:8,value:4,
    result:(n:number)=>n<=2?'Harbor loop · beginner friendly':n<=5?'Half-day paddle · island shoreline':'Full day · guided crossing and lunch',
    hint:'Show the route, meeting point and equipment alongside departures. Offer a private date request if a scheduled trip is full.',
    features:['Route guides with duration and skill level','Departure links to your current booking system','Custom requests for private tours and charters'],
    faq:['What happens when a departure sells out?','I can add a way to ask about a second date or a private trip. Your team confirms availability and price before a guest books.'],
    quote:'Tour comparison and private trip inquiry',price:2500,icon:'M2 29 13 10l5 9L25 6l13 23ZM9 17l4 2 3-3M20 16l5 2 4-4M3 34q4-3 8 0t8 0 8 0 8 0'
  }
]
export type Track=typeof tracks[number]
export const trackAt=(path:string)=>tracks.find(x=>x.slug===path.split('/').filter(Boolean)[0])
export const homeCopy='We build websites that help Pacific Northwest stays, venues and experiences turn visitors into direct bookings and inquiries.'
export const titleFor=(t?:Track)=> t?t.title+' in the Pacific Northwest | LodgePNW':'Websites for PNW Stays, Venues & Experiences | LodgePNW'
export const faqFor=(t?:Track)=>[
 t?.faq||['Who is LodgePNW for?','Independent places to stay, wedding venues, retreat centers, wineries and tour operators across Washington, Oregon and North Idaho. I work remotely and answer your emails myself.'],
 ['What does the free demo include?','I’ll choose one part of your site, like the room comparison or tour request, and show you how I’d redesign it for your guests. You decide whether to proceed. No deposit or call required.'],
 ['Can we keep our current booking tools?','Yes. I start with the calendar, inquiry form or reservation software you use today. We’ll confirm what it supports before agreeing on any integration.'],
 ['How do payments work?','Once you approve the scope and fixed price, you pay half to start and the other half at launch. Existing software and hosting subscriptions stay with you.'],
 ['How long will it take?','Plan on about 10 business days for a focused update or 3 to 4 weeks for a full site once content and access are ready. I’ll confirm timing in the proposal.'],
 ['Do you offer ongoing support?','Optional support starts at $600 per month with a three-month minimum. It can include local search pages, Google Business Profile updates and email to guests who have opted in.']
]
