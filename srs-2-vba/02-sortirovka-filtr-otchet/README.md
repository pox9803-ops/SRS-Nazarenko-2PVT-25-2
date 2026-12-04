# Тема 2. Автоматизация сортировки, фильтрации и формирования отчётов

*Назаренко Роман Павлович, 2 ПВТ 25-2. Форма контроля: работа в программе VBA / на ПК.*

## Задание
Есть таблица продаж (Дата, Менеджер, Товар, Кол-во, Сумма). Нужно макросом:
1. отсортировать данные по менеджеру (А→Я) и по сумме (по убыванию);
2. отобрать продажи больше 100 000;
3. вывести их на лист «Отчёт» и добавить итоги по каждому менеджеру.

## Основные средства VBA
| Действие | Объект / метод |
|---|---|
| Сортировка | `Worksheet.Sort`, `SortFields.Add`, `.Apply` (или `Range.Sort`) |
| Фильтрация | `Range.AutoFilter Field, Criteria1`, `AutoFilterMode = False` |
| Копирование видимых строк | `Range.SpecialCells(xlCellTypeVisible).Copy` |
| Последняя строка | `Cells(Rows.Count, 1).End(xlUp).Row` |
| Ускорение | `Application.ScreenUpdating = False` |

## Код (фрагмент)
```vba
With wsD.Sort
    .SortFields.Clear
    .SortFields.Add Key:=wsD.Range("B2:B" & lastRow), Order:=xlAscending
    .SortFields.Add Key:=wsD.Range("E2:E" & lastRow), Order:=xlDescending
    .SetRange rng
    .Header = xlYes
    .Apply
End With

rng.AutoFilter Field:=5, Criteria1:=">100000"
rng.SpecialCells(xlCellTypeVisible).Copy wsR.Range("A3")
wsD.AutoFilterMode = False
```
Полный код: процедуры `CreateTestData` и `BuildSalesReport` в [`Nazarenko_SRS.bas`](../vba/Nazarenko_SRS.bas).

## Порядок выполнения на ПК
1. Импортировать модуль, запустить `CreateTestData` — появится лист «Данные» с 50 строками.
2. Запустить `BuildSalesReport` — данные отсортированы, создан лист «Отчёт» с крупными продажами и итогами.

## Вывод
Ручная сортировка, фильтрация и подсчёт заняли бы несколько минут и могли привести к ошибкам. Макрос делает то же самое за секунду и одинаково каждый раз.
