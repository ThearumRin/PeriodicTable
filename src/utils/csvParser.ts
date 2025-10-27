import { ElementData } from "@/types/element";

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current.trim());
  return result;
}

export async function loadElementData(): Promise<ElementData[]> {
  const response = await fetch("/element_properties.csv");
  const text = await response.text();
  
  const lines = text.split("\n").filter(line => line.trim());
  const headers = parseCSVLine(lines[0]);
  const elements: ElementData[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    const element: any = {};
    
    headers.forEach((header, index) => {
      element[header.trim()] = values[index]?.trim() || "";
    });
    
    elements.push(element as ElementData);
  }

  return elements;
}
