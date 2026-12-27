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

/** The parts of a note; an appointment from before the booking dialog has only the note itself. */
export function readNote(text: string) {
  const [, services, location, guests, note] =
    /^Services: (.*)\nLocation: (.*)\nPeople: (\d*)(?:\nNote: ([\s\S]*))?$/.exec(text) ?? [];
  return services === undefined
    ? { services: '', location: '', guests: '', note: text }
    : { services, location, guests, note: note ?? '' };
}
