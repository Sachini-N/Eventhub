import shed11 from '../../Projects/assets/shed-11.jpg';
import shed12 from '../../Projects/assets/shed-12.jpg';

// Match only the original records so future SHED events keep their own artwork.
export const shedPosters = new Map([
  ['6ab0ea12f6bd124e043de0dc', {
    title: 'The SHED 11.0 | Climate & EarthTech Community Meetup',
    image: shed11,
  }],
  ['6b1f8ac0c020b78dcda708d4', {
    title: 'The SHED 12.0 | Research & Innovation Community Meetup',
    image: shed12,
    missingUpload: '/uploads/event-cover-6b1f8ac0c020b78dcda708d4-1797229248901-64429.jpg',
  }],
]);

export function getEventCover(event) {
  const cover = typeof event?.coverImage === 'string' ? event.coverImage.trim() : '';
  const poster = shedPosters.get(event?._id || event?.id);
  if (poster && (!cover || cover === poster.missingUpload || cover.startsWith('https://images.unsplash.com/photo-1540575467063-178a50c2df87'))) {
    return poster.image;
  }
  return cover;
}
