class Scheme {
  final String id;
  final String name;
  final String description;
  final String category;
  final String deadline;
  final String? amount;
  final List<String> eligibility;
  final String benefits;

  Scheme({
    required this.id,
    required this.name,
    required this.description,
    required this.category,
    required this.deadline,
    this.amount,
    required this.eligibility,
    required this.benefits,
  });

  factory Scheme.fromJson(Map<String, dynamic> json) {
    return Scheme(
      id: json['id'] ?? '',
      name: json['name'] ?? '',
      description: json['description'] ?? '',
      category: json['category'] ?? 'General',
      deadline: json['deadline'] ?? 'Not specified',
      amount: json['amount'],
      eligibility: List<String>.from(json['eligibility'] ?? []),
      benefits: json['benefits'] ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'description': description,
      'category': category,
      'deadline': deadline,
      'amount': amount,
      'eligibility': eligibility,
      'benefits': benefits,
    };
  }
}
