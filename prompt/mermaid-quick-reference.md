# Mermaid Quick Reference

## Your Example: API Architecture Diagram

```mdx
<Mermaid
  chart="
graph TD;
subgraph AA [Consumers]
A[Mobile app];
B[Web app];
C[Node.js client];
end
subgraph BB [Services]
E[REST API];
F[GraphQL API];
G[SOAP API];
end
Z[GraphQL API];
A --> Z;
B --> Z;
C --> Z;
Z --> E;
Z --> F;
Z --> G;"
/>
```

## Key Syntax Elements

### Subgraphs
```mermaid
subgraph ID [Title]
    node1;
    node2;
end
```

### Node Types
- `A[Text]` - Rectangle node
- `B{Text}` - Diamond/decision node
- `C(Text)` - Rounded rectangle
- `D>Text]` - Asymmetric shape
- `E((Text))` - Circle

### Connections
- `A --> B` - Arrow
- `A --- B` - Line
- `A -.-> B` - Dotted arrow
- `A ==> B` - Thick arrow
- `A -->|Text| B` - Arrow with label

### Direction
- `graph TD` - Top to bottom
- `graph LR` - Left to right
- `graph BT` - Bottom to top
- `graph RL` - Right to left

## Common Patterns

### Basic Flow
```mermaid
graph TD;
    A[Start] --> B{Decision?};
    B -->|Yes| C[Process];
    B -->|No| D[End];
    C --> D;
```

### System Architecture
```mermaid
graph TD;
    subgraph Frontend [Frontend Layer]
        A[React App];
        B[Vue App];
    end
    subgraph Backend [Backend Layer]
        C[API Gateway];
        D[User Service];
        E[Auth Service];
    end
    subgraph Database [Database Layer]
        F[PostgreSQL];
        G[Redis];
    end
    A --> C;
    B --> C;
    C --> D;
    C --> E;
    D --> F;
    E --> G;
```

### Data Flow
```mermaid
graph LR;
    A[Input] --> B[Process];
    B --> C[Output];
    B --> D[Log];
    B --> E[Cache];
```

## Tips for MDX Usage

1. **Escape quotes**: Use `\"` for quotes within the chart string
2. **Line breaks**: Use `\n` for explicit line breaks
3. **Indentation**: Keep consistent indentation for readability
4. **Theme**: The component automatically adapts to light/dark themes 