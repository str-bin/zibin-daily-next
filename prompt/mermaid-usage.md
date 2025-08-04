# Mermaid Component Usage Guide

## Overview

The Mermaid component allows you to render Mermaid diagrams directly in your MDX files. It supports both light and dark themes and automatically adapts to your site's theme.

## Basic Usage

```mdx
<Mermaid
  chart="
graph TD;
    A[Start] --> B{Decision?};
    B -->|Yes| C[Process];
    B -->|No| D[End];
    C --> D;"
/>
```

## Available Chart Types

### 1. Flowcharts

```mdx
<Mermaid
  chart="
graph TD;
    A[Start] --> B{Decision?};
    B -->|Yes| C[Process];
    B -->|No| D[End];
    C --> D;"
/>
```

### 2. Sequence Diagrams

```mdx
<Mermaid
  chart="
sequenceDiagram
    participant Alice
    participant Bob
    Alice->>John: Hello John, how are you?
    loop Healthcheck
        John->>John: Fight against hypochondria
    end
    Note right of John: Rational thoughts <br/>prevail!
    John-->>Alice: Great!
    John->>Bob: How about you?
    Bob-->>John: Jolly good!"
/>
```

### 3. Class Diagrams

```mdx
<Mermaid
  chart="
classDiagram
    class Animal {
        +String name
        +int age
        +makeSound()
    }
    class Dog {
        +bark()
    }
    class Cat {
        +meow()
    }
    Animal <|-- Dog
    Animal <|-- Cat"
/>
```

### 4. Entity Relationship Diagrams

```mdx
<Mermaid
  chart="
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    CUSTOMER {
        string name
        string email
    }
    ORDER {
        int orderNumber
        date orderDate
    }
    ORDER_ITEM {
        int quantity
        float price
    }"
/>
```

### 5. User Journey Diagrams

```mdx
<Mermaid
  chart="
journey
    title My working day
    section Go to work
      Make tea: 5: Me
      Go upstairs: 3: Me
      Do work: 1: Me, Cat
    section Go home
      Go downstairs: 5: Me
      Sit down: 5: Me"
/>
```

### 6. Gantt Charts

```mdx
<Mermaid
  chart="
gantt
    title A Gantt Chart
    dateFormat  YYYY-MM-DD
    section Section
    A task           :a1, 2014-01-01, 30d
    Another task     :after a1  , 20d
    section Another
    Task in sec      :2014-01-12  , 12d
    another task      : 24d"
/>
```

### 7. Pie Charts

```mdx
<Mermaid
  chart="
pie title Pets adopted by volunteers
    \"Dogs\" : 386
    \"Cats\" : 85
    \"Rats\" : 15"
/>
```

## Advanced Features

### Subgraphs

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

### Styling

```mdx
<Mermaid
  chart="
graph TD;
    A[Start] --> B{Decision?};
    B -->|Yes| C[Process];
    B -->|No| D[End];
    C --> D;
    
    classDef startEnd fill:#f9f,stroke:#333,stroke-width:2px;
    classDef decision fill:#bbf,stroke:#333,stroke-width:2px;
    classDef process fill:#bfb,stroke:#333,stroke-width:2px;
    
    class A,D startEnd;
    class B decision;
    class C process;"
/>
```

### Links and Tooltips

```mdx
<Mermaid
  chart="
graph LR;
    A[Start] --> B{Decision?};
    B -->|Yes| C[Process];
    B -->|No| D[End];
    C --> D;
    
    click A \"https://example.com\" \"Go to example\"
    click B \"https://example.com\" \"Go to example\"
    click C \"https://example.com\" \"Go to example\"
    click D \"https://example.com\" \"Go to example\""
/>
```

## Best Practices

1. **Indentation**: Use proper indentation in your chart strings for better readability
2. **Line Breaks**: Use `\n` for line breaks within the chart string
3. **Quotes**: Escape quotes properly within the chart string
4. **Complexity**: For very complex diagrams, consider breaking them into smaller components
5. **Performance**: Large diagrams may take a moment to render

## Troubleshooting

### Common Issues

1. **Chart not rendering**: Check that the chart syntax is valid Mermaid syntax
2. **Theme not updating**: The component automatically detects theme changes, but you may need to refresh the page
3. **Syntax errors**: Use the [Mermaid Live Editor](https://mermaid.live/) to test your syntax before adding to MDX

### Debug Mode

If you need to debug chart rendering, check the browser console for any error messages. The component will log errors if the chart fails to render.

## Examples Repository

For more examples and use cases, check the content/docs directory in this project for real-world implementations of the Mermaid component.

## External Resources

- [Mermaid Documentation](https://mermaid.js.org/)
- [Mermaid Live Editor](https://mermaid.live/)
- [Mermaid Syntax Reference](https://mermaid.js.org/syntax/flowchart.html) 