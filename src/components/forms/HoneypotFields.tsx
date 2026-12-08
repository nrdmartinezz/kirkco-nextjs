export function HoneypotFields() {
  return (
    <>
      <div className="absolute left-[-9999px] h-0 overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
        <label>
          Department
          <input name="department" tabIndex={-1} autoComplete="off" hidden />
        </label>
      </div>
    </>
  );
}
