export const CATEGORY_LABELS = {
    DOCTOR: 'Γιατρός',
    TUTOR: 'Καθηγητής',
    TRAINER: 'Προπονητής',
    HAIRDRESSER: 'Κομμωτήριο',
    TECHNICIAN: 'Τεχνικός',
    OTHER: 'Άλλο',
};

export function categoryLabel(value) {
    return CATEGORY_LABELS[value] || value;
}