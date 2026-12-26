import { SchemaPathTree, maxLength, pattern, required } from '@angular/forms/signals';
import { Contact } from '../models/models';

/** 7 to 15 digits, with an optional + and the usual separators; the API checks the same. */
const PHONE = /^\s*\+?(?:[\s().-]*\d){7,15}[\s().-]*$/;

/** The rules for a mobile number and an address, on any form that has them. */
export function contactRules(path: SchemaPathTree<Contact>): void {
  required(path.phone);
  pattern(path.phone, PHONE);
  maxLength(path.phone, 30);
  required(path.address);
  pattern(path.address, /\S/);
  maxLength(path.address, 300);
}
