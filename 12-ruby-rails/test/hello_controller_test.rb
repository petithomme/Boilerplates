ENV["RAILS_ENV"] = "test"
require "minitest/autorun"
require_relative "../config/environment"

class HelloControllerTest < Minitest::Test
  def test_index_renders_the_greeting
    controller = HelloController.new
    rendered = nil
    controller.define_singleton_method(:render) { |**options| rendered = options }

    controller.index

    assert_equal({ json: { message: "Hello, world!" } }, rendered)
  end
end
