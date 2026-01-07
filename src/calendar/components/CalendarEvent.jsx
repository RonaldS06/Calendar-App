export const CalendarEvent = ({ event }) => {
  const { title, user } = event;
  return (
    <>
      <strong>{title}</strong>
      <p className="mt-2">
        {" "}
        - {user.name} {user.lastname}
      </p>
    </>
  );
};
