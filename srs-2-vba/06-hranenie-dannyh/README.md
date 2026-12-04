# Тема 6. Организация хранения и обработки данных средствами VBA

*Назаренко Роман Павлович, 2 ПВТ 25-2. Форма контроля: работа на ПК.*

## Где хранить данные в VBA
| Средство | Особенность | Пример |
|---|---|---|
| Переменные | Одно значение | `Dim total As Double` |
| Константы | Неизменяемое значение | `Const VAT As Double = 0.12` |
| Статические массивы | Фиксированный размер | `Dim m(1 To 12) As Long` |
| Динамические массивы | `ReDim`, `ReDim Preserve` | `ReDim days(1 To n)` |
| Массив из диапазона | Быстрая обработка листа | `arr = Range("E2:E51").Value` |
| Коллекция `Collection` | Список объектов | `col.Add item` |
| Словарь `Dictionary` | Пары ключ–значение | `dict("Ким") = 1000` |
| Пользовательский тип | Запись из нескольких полей | `Type Sale … End Type` |
| Лист Excel | Постоянное хранение | `Worksheets("Данные")` |

## Практика 1. Диапазон → массив → сумма
```vba
data = Worksheets("Данные").Range("E2:E51").Value   ' двумерный массив (50 × 1)
For i = LBound(data, 1) To UBound(data, 1)
    sum = sum + data(i, 1)
Next i
```
Работа с массивом в памяти в десятки раз быстрее, чем обращение к каждой ячейке.

## Практика 2. Динамический массив
```vba
Dim days() As String
ReDim days(1 To 3)
days(1) = "Пн": days(2) = "Вт": days(3) = "Ср"
ReDim Preserve days(1 To 4)   ' Preserve сохраняет старые значения
days(4) = "Чт"
Debug.Print Join(days, ", ")   ' Пн, Вт, Ср, Чт
```

## Практика 3. Словарь: итоги по менеджерам
```vba
Set dict = CreateObject("Scripting.Dictionary")
For i = 2 To lastRow
    key = ws.Cells(i, 2).Value
    dict(key) = dict(key) + ws.Cells(i, 5).Value
Next i
```

## Практика 4. Пользовательский тип
```vba
Type Sale
    Manager As String
    Amount As Currency
    SaleDate As Date
End Type

Dim s As Sale
s.Manager = "Ким": s.Amount = 150000: s.SaleDate = Date
```

Полный код: `ArrayDemo`, `AddTotalsByManager` в [`Nazarenko_SRS.bas`](../vba/Nazarenko_SRS.bas).
