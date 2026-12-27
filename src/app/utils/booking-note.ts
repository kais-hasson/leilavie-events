/** What a customer tells about an event. The API keeps it as one text, the appointment's note. */
export interface BookingDetails {
  services: string[];
  location: string;
  guests: number | null;
  note: string;
}

/** The longest note the API takes. */
export const NOTE_MAX = 500;

const oneLine = (text: string) => text.trim().replace(/\s+/g, ' ');

export function writeNote({ services, location, guests, note }: BookingDetails): string {
  const lines = [
    `Services: ${services.map(oneLine).join(', ')}`,
    `Location: ${oneLine(location)}`,
    `People: ${guests ?? ''}`,
  ];
  if (note.trim()) {
    lines.push(`Note: ${note.trim()}`);
  }
  return lines.join('\n');
}

/** The services in a note. `titles` are the current ones, as a title may have a comma in it. */
export function servicesOf(text: string, titles: string[]): string[] {
  let rest = `, ${readNote(text).services}, `;
  const found = titles.filter((title) => {
    const known = rest.includes(`, ${oneLine(title)}, `);
    rest = rest.replace(`, ${oneLine(title)}, `, ', ');
    return known;
  });
  return [...found, ...rest.split(', ').filter(Boolean)];
}

/** The parts of a note; an appointment from before the booking dialog has only the note itself. */
export function readNote(text: string) {
  const [, services, location, guests, note] =
    /^Services: (.*)\nLocation: (.*)\nPeople: (\d*)(?:\nNote: ([\s\S]*))?$/.exec(text) ?? [];
  return services === undefined
    ? { services: '', location: '', guests: '', note: text }
    : { services, location, guests, note: note ?? '' };
}
