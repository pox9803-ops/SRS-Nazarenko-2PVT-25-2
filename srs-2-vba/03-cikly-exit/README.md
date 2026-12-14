# Тема 3. Управление выполнением и досрочное завершение циклов в VBA

*Назаренко Роман Павлович, 2 ПВТ 25-2. Форма контроля: СРС.*

## Виды циклов в VBA
| Цикл | Когда использовать |
|---|---|
| `For i = 1 To N [Step k] … Next` | Известно количество повторений |
| `For Each x In коллекция … Next` | Перебор ячеек, листов, элементов массива |
| `Do While условие … Loop` | Пока условие истинно (с предпроверкой) |
| `Do … Loop Until условие` | Хотя бы один раз, до выполнения условия |
| `While … Wend` | Устаревший, лучше `Do While` |

## Досрочное завершение
- `Exit For` — немедленно выйти из цикла `For` / `For Each`.
- `Exit Do` — выйти из цикла `Do`.
- `Exit Sub` / `Exit Function` — выйти из всей процедуры.
- В VBA **нет `Continue`**: пропуск итерации делают через `If … Then` или `GoTo` на метку перед `Next`/`Loop`.

## Пример 1. Поиск первой подходящей строки
```vba
For i = 2 To lastRow
    If ws.Cells(i, 5).Value > 500000 Then
        found = True
        Exit For        ' дальше искать не нужно
    End If
Next i
```

## Пример 2. Пропуск итерации и выход из Do
```vba
Do While True
    n = n + 1
    If n Mod 2 = 0 Then GoTo NextIter   ' пропускаем чётные
    s = s + n
    If s > 100 Then Exit Do
NextIter:
Loop
```

## Пример 3. Защита от бесконечного цикла
```vba
Dim guard As Long
Do Until ws.Cells(r, 1).Value = ""
    r = r + 1
    guard = guard + 1
    If guard > 100000 Then Exit Do   ' аварийный выход
Loop
```
Прервать зависший макрос вручную можно клавишами **Ctrl+Break** (Esc).

## Вывод
Досрочный выход экономит время (не нужно просматривать все строки после находки) и защищает от бесконечных циклов. Полный код: `FindFirstBigSale`, `LoopDemo` в [`Nazarenko_SRS.bas`](../vba/Nazarenko_SRS.bas).
