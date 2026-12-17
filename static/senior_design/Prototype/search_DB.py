from textwrap import dedent
from db_connection import CURSOR


def search_physicians(limit: int = 5, full_name: str = "", degree: str = "", gender: str = "", 
                      address: str = "", language: str = "", specialty: list[str] = []) -> str:
    """Search physicians based on multiple criteria"""
    
    # getting all the items for the search
    query = """
        SELECT DISTINCT 
            p.id, p.full_name, p.degree, p.gender, p.address
        FROM physician p
        LEFT JOIN language l ON p.id = l.physician_id
        LEFT JOIN specialty s ON p.id = s.physician_id
        WHERE 1=1
    """
    
    # creating paramaters from the input

    params = []
    
    if full_name and full_name.strip(): # surrounding % allows searching partially
        query += " AND p.full_name LIKE ?"
        params.append(f"%{full_name.strip()}%")
    
    if degree and degree != "All":
        query += " AND p.degree = ?"
        params.append(degree)
    
    if gender and gender != "All":
        query += " AND p.gender = ?"
        params.append(gender)
    
    if address and address.strip():
        query += " AND p.address LIKE ?"
        params.append(f"%{address.strip()}%")
    
    if language and language != "All":
        query += " AND l.language = ?"
        params.append(language)

    if specialty: # needed since specialty is a list
        placeholders = ', '.join(['?'] * len(specialty))
        query += f" AND s.specialty IN ({placeholders})"
        
        params.extend(specialty)
    
    query += f" LIMIT {limit}"
    
    CURSOR.execute(query, params)
    rows = CURSOR.fetchall()
    
    if not rows:
        return "No physicians found matching the criteria."
    
    output = f"**Found {len(rows)} physician(s):**\n\n"
    
    for idx, row in enumerate(rows, 1):
        physician_id, name, degree, gender, address = row

        # joining the 1 to many relationship
        
        CURSOR.execute("SELECT language FROM language WHERE physician_id = ?", (physician_id,))
        lang_rows = CURSOR.fetchall()
        languages = ", ".join([l[0] for l in lang_rows]) if lang_rows else "None"
        
        CURSOR.execute("SELECT specialty FROM specialty WHERE physician_id = ?", (physician_id,))
        spec_rows = CURSOR.fetchall()
        specialties = ", ".join([s[0] for s in spec_rows]) if spec_rows else "None"
        

        ## ** represent bold in Markdown
        output += f"- **{idx}. {name}** **Degree:** {degree} **Gender:** {gender} **Address:** {address} **Languages:** {languages} **Specialties:** {specialties} \n"
    
    
    return dedent(output) # textwrap dedent allows multiple rows of Markdown to work