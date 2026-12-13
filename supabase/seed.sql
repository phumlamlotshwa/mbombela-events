-- Sample data for development only. Delete it before launch:
--   delete from events; delete from organisers;
-- Cover images are temporary Pexels placeholders.

begin;

insert into organisers (slug, name, bio, verified) values
  ('zoo-lake-events', 'Zoo Lake Events Co.', 'Open-air parties and concerts around Joburg''s parks since 2019.', true),
  ('afro-pulse', 'Afro Pulse Live', 'Bringing the biggest Afrobeats and amapiano names to South African stages.', true),
  ('jozi-food-collective', 'Jozi Food Collective', 'A group of independent chefs, bakers and coffee roasters.', true),
  ('rosebank-galleries', 'Rosebank Galleries Collective', 'Monthly late-night openings across Rosebank''s independent galleries.', false),
  ('golden-hour', 'Golden Hour Picnics', 'Styled picnics with live music in the prettiest gardens in KZN.', true),
  ('lowveld-makers', 'Lowveld Makers Market', 'Local farmers, crafters and food stalls from across Mpumalanga.', true),
  ('kasi-sundays', 'Kasi Sundays', 'Afternoon sessions with the best DJs from Soweto and beyond.', true),
  ('pretoria-jazz-society', 'Pretoria Jazz Society', 'Live jazz in gardens and courtyards around the capital.', false),
  ('cape-sundowners', 'Cape Sundowners', 'Sunset sets by the water, all summer long.', true);

-- New Year's Eve at Zoo Lake
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'new-years-eve-zoo-lake', id, 'New Year''s Eve at Zoo Lake', 'Music', 'Say goodbye to 2026 by the water. Three DJs take you from sunset to midnight, with food trucks, a full bar and a countdown over the lake. Bring a blanket, bring your crew and stay for the first sunrise of the year if you like.', array['18+ only, ID required', 'No glass or cooler boxes', 'Gates open at 17:00'], '2026-12-31 18:00:00+02', 'Zoo Lake', 'Johannesburg', 'https://images.pexels.com/photos/33736010/pexels-photo-33736010.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', true
from organisers where slug = 'zoo-lake-events';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('general', 'General', null, 35000, 1730, 1190, 0),
  ('vip', 'VIP Deck', 'Raised deck with a private bar and a welcome drink', 85000, 1270, 1190, 1)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'new-years-eve-zoo-lake';

-- Afro Beats Festival
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'afro-beats-festival', id, 'Afro Beats Festival', 'Music', 'A full day of Afrobeats, amapiano and Afro-house across two stages. Expect big headline sets, local up-and-comers and food from some of Joburg''s best street vendors.', array['18+ only, ID required', 'Cashless venue, cards and tap only', 'Free parking on site'], '2026-12-19 14:00:00+02', 'Ticketpro Dome', 'Johannesburg', 'https://images.pexels.com/photos/2990835/pexels-photo-2990835.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'afro-pulse';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('early-bird', 'Early Bird', null, 35000, 654, 654, 0),
  ('general', 'General', null, 45000, 684, 654, 1),
  ('golden-circle', 'Golden Circle', 'Standing area right in front of the main stage', 95000, 662, 654, 2)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'afro-beats-festival';

-- The Urban Food Market
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'urban-food-market', id, 'The Urban Food Market', 'Food', 'Over 40 stalls under the trees at Melrose Arch: wood-fired pizza, bunny chow, vegan bites, craft coffee and plenty of dessert. Entry is free, you only pay for what you eat.', array['All ages welcome', 'Dogs on leads are welcome', 'Most stalls take card'], '2026-12-20 10:00:00+02', 'Melrose Arch', 'Johannesburg', 'https://images.pexels.com/photos/2089712/pexels-photo-2089712.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'jozi-food-collective';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('entry', 'Free entry', null, 0, 1500, 600, 0)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'urban-food-market';

-- Gallery Night
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'gallery-night', id, 'Gallery Night', 'Arts', 'Walk between six galleries that stay open late for one night only. Meet the artists, see new work before anyone else and end the night with a drink on the rooftop.', array['Ticket includes one welcome drink', 'Walking between venues, wear comfy shoes'], '2026-12-17 18:30:00+02', 'Rosebank', 'Johannesburg', 'https://images.pexels.com/photos/34633/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'rosebank-galleries';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('general', 'General', null, 8000, 200, 126, 0)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'gallery-night';

-- Sunset Picnic
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'sunset-picnic', id, 'Sunset Picnic', 'Lifestyle', 'We set up the blankets, cushions and fairy lights, you bring the people. An acoustic duo plays as the sun goes down over the gardens.', array['Picnic baskets available to pre-order', 'Moves indoors if it rains'], '2026-12-26 16:00:00+02', 'Durban Botanic Gardens', 'Durban', 'https://images.pexels.com/photos/5490339/pexels-photo-5490339.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'golden-hour';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('single', 'Picnic spot', null, 19000, 207, 189, 0),
  ('for-two', 'Picnic for two', 'Includes a filled basket with snacks and drinks', 52000, 193, 189, 1)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'sunset-picnic';

-- Sunday Drum Circle
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'sunday-drum-circle', id, 'Sunday Drum Circle', 'Music', 'Bring a drum or just come and listen. A relaxed Sunday afternoon on the grass with drummers of all levels. A few drums are available to borrow.', array['All ages welcome', 'Bring something to sit on'], '2026-12-20 16:00:00+02', 'Emmarentia Dam', 'Johannesburg', 'https://images.pexels.com/photos/33165130/pexels-photo-33165130.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'zoo-lake-events';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('entry', 'Free entry', null, 0, 150, 0, 0)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'sunday-drum-circle';

-- Lowveld Summer Market
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'lowveld-summer-market', id, 'Lowveld Summer Market', 'Food', 'Fresh produce from Lowveld farms, handmade crafts, plants and a big breakfast section. Come early for the best pick of the avocados and litchis.', array['All ages welcome', 'Some stalls are cash only'], '2026-12-19 08:00:00+02', 'Lowveld Botanical Garden', 'Mbombela', 'https://images.pexels.com/photos/3213283/pexels-photo-3213283.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'lowveld-makers';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('entry', 'Free entry', null, 0, 800, 0, 0)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'lowveld-summer-market';

-- Amapiano Sundays
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'amapiano-sundays', id, 'Amapiano Sundays', 'Nightlife', 'An afternoon of amapiano with resident DJs and a surprise guest. Dress to dance.', array['18+ only, ID required'], '2026-12-20 14:00:00+02', 'Vilakazi Street', 'Soweto', 'https://images.pexels.com/photos/1047443/pexels-photo-1047443.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'kasi-sundays';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('general', 'General', null, 12000, 300, 300, 0),
  ('vip', 'VIP', null, 30000, 300, 300, 1)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'amapiano-sundays';

-- Jazz on the Lawn
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'jazz-on-the-lawn', id, 'Jazz on the Lawn', 'Music', 'Two sets of live jazz in a garden in Brooklyn. Pack a picnic or book a table and let the band do the rest.', array['Picnics welcome', 'Chairs not provided with general tickets'], '2027-01-02 16:00:00+02', 'Brooklyn', 'Pretoria', 'https://images.pexels.com/photos/12004626/pexels-photo-12004626.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'pretoria-jazz-society';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('general', 'General', null, 20000, 230, 80, 0),
  ('table', 'Table for four', 'Reserved table and chairs near the stage', 100000, 120, 80, 1)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'jazz-on-the-lawn';

-- Mbombela Night Market
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'mbombela-night-market', id, 'Mbombela Night Market', 'Food', 'Street food, live music and local makers under the lights. A good Friday night out for the whole family.', array['All ages welcome', 'Parking at the mall'], '2026-12-18 17:00:00+02', 'Riverside Mall', 'Mbombela', 'https://images.pexels.com/photos/29416189/pexels-photo-29416189.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'lowveld-makers';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('entry', 'Free entry', null, 0, 1000, 0, 0)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'mbombela-night-market';

-- Rooftop House Party
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'rooftop-house-party', id, 'Rooftop House Party', 'Nightlife', 'House music on a Braamfontein rooftop with views over the city.', array['18+ only, ID required'], '2026-12-26 20:00:00+02', 'Braamfontein', 'Johannesburg', 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'kasi-sundays';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('general', 'General', null, 18000, 250, 250, 0)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'rooftop-house-party';

-- Sundowner Sessions
insert into events (slug, organiser_id, title, category, description, good_to_know, starts_at, venue, city, cover_image_url, status, is_featured)
select 'sundowner-sessions', id, 'Sundowner Sessions', 'Music', 'Deep house and soul by the water as the sun sets behind the harbour. Arrive early to grab a good spot.', array['18+ only, ID required', 'Last entry at 20:00'], '2027-01-09 17:30:00+02', 'V&A Waterfront', 'Cape Town', 'https://images.pexels.com/photos/1763068/pexels-photo-1763068.jpeg?auto=compress&cs=tinysrgb&w=1600', 'published', false
from organisers where slug = 'cape-sundowners';
insert into ticket_types (event_id, code, name, description, price_cents, quantity, sold, sort_order)
select e.id, v.* from events e, (values
  ('early-bird', 'Early Bird', null, 20000, 130, 130, 0),
  ('general', 'General', null, 25000, 510, 130, 1),
  ('vip', 'VIP', 'Lounge area with table service', 60000, 160, 130, 2)
) as v(code, name, description, price_cents, quantity, sold, sort_order)
where e.slug = 'sundowner-sessions';

commit;