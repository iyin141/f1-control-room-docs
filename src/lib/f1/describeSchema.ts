import { z, type ZodTypeAny } from "zod";

export interface ShapeRow {
  path: string;
  type: string;
  optional: boolean;
  description?: string;
}

function unwrap(schema: ZodTypeAny): { schema: ZodTypeAny; optional: boolean; description?: string } {
  let s = schema;
  let optional = false;
  let description = s.description;
  while (true) {
    const def = (s as { _def: { typeName: string; innerType?: ZodTypeAny } })._def;
    if (def.typeName === "ZodOptional" || def.typeName === "ZodNullable" || def.typeName === "ZodDefault") {
      optional = true;
      s = def.innerType as ZodTypeAny;
      description = description ?? s.description;
      continue;
    }
    if (def.typeName === "ZodEffects") {
      // @ts-expect-error - zod internals
      s = def.schema as ZodTypeAny;
      description = description ?? s.description;
      continue;
    }
    break;
  }
  return { schema: s, optional, description };
}

function typeLabel(schema: ZodTypeAny): string {
  const def = (schema as { _def: { typeName: string } })._def;
  switch (def.typeName) {
    case "ZodString":
      return "string";
    case "ZodNumber":
      return "number";
    case "ZodBoolean":
      return "boolean";
    case "ZodDate":
      return "date";
    case "ZodLiteral": {
      const lit = (schema as unknown as { _def: { value: unknown } })._def.value;
      return JSON.stringify(lit);
    }
    case "ZodEnum": {
      const values = (schema as unknown as { _def: { values: string[] } })._def.values;
      return values.map((v) => `"${v}"`).join(" | ");
    }
    case "ZodArray": {
      const inner = (schema as unknown as { _def: { type: ZodTypeAny } })._def.type;
      return `${typeLabel(unwrap(inner).schema)}[]`;
    }
    case "ZodObject":
      return "object";
    case "ZodRecord":
      return "object<string, unknown>";
    case "ZodUnion":
    case "ZodDiscriminatedUnion": {
      const opts = (schema as unknown as { _def: { options: ZodTypeAny[] } })._def.options;
      return opts.map((o) => typeLabel(unwrap(o).schema)).join(" | ");
    }
    case "ZodAny":
    case "ZodUnknown":
      return "unknown";
    case "ZodNull":
      return "null";
    case "ZodTuple":
      return "tuple";
    default:
      return def.typeName.replace(/^Zod/, "").toLowerCase();
  }
}

function walk(schema: ZodTypeAny, prefix: string, rows: ShapeRow[], depth: number): void {
  if (depth > 4) return;
  const { schema: inner } = unwrap(schema);
  const def = (inner as { _def: { typeName: string } })._def;

  if (def.typeName === "ZodObject") {
    const shape = (inner as unknown as z.ZodObject<z.ZodRawShape>).shape;
    for (const [key, child] of Object.entries(shape)) {
      const { schema: childInner, optional, description } = unwrap(child);
      const childDef = (childInner as { _def: { typeName: string } })._def;
      const path = prefix ? `${prefix}.${key}` : key;
      rows.push({ path, type: typeLabel(childInner), optional, description });
      if (childDef.typeName === "ZodObject") {
        walk(childInner, path, rows, depth + 1);
      } else if (childDef.typeName === "ZodArray") {
        const arrInner = (childInner as unknown as { _def: { type: ZodTypeAny } })._def.type;
        const arrUnwrapped = unwrap(arrInner).schema;
        const arrDef = (arrUnwrapped as { _def: { typeName: string } })._def;
        if (arrDef.typeName === "ZodObject") {
          walk(arrUnwrapped, `${path}[]`, rows, depth + 1);
        }
      }
    }
  }
}

export function describeSchema(schema: ZodTypeAny): ShapeRow[] {
  const rows: ShapeRow[] = [];
  const { schema: inner } = unwrap(schema);
  const def = (inner as { _def: { typeName: string } })._def;
  if (def.typeName === "ZodArray") {
    const arrInner = unwrap((inner as unknown as { _def: { type: ZodTypeAny } })._def.type).schema;
    rows.push({ path: "[]", type: typeLabel(inner), optional: false });
    walk(arrInner, "[]", rows, 0);
  } else {
    walk(inner, "", rows, 0);
  }
  return rows;
}