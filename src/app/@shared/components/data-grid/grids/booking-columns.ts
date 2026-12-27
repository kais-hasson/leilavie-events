import { ColDef } from 'ag-grid-community';
import { TextKey } from '../../../../config/content';
import { Appointment } from '../../../../models/models';
import { readNote } from '../../../../utils/booking-note';

/** What the customer told about the event, a column for each part. */
export function bookingColumns(text: (key: TextKey) => string): ColDef<Appointment>[] {
  const column = (
    part: keyof ReturnType<typeof readNote>,
    headerName: string,
    minWidth: number,
  ): ColDef<Appointment> => {
    const value = ({ data }: { data?: Appointment }) => readNote(data?.note ?? '')[part];
    return { colId: part, headerName, minWidth, valueGetter: value, tooltipValueGetter: value };
  };
  return [
    column('services', text('manage.booking-services'), 200),
    column('location', text('manage.booking-location'), 180),
    column('guests', text('manage.booking-guests'), 100),
    column('note', text('manage.note'), 160),
  ];
}
